import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getRepositoryEntryShow: oc
    .route({
      method: 'GET',
      path: '/repository/entry/show',
      tags: ['service/media_tabular_extractsheet'],
      summary: 'API for Extract sheets',
      description: 'API to call: Extract sheets',
      successDescription: 'No response was specified',
    })
    .input(
      z.object({
        output: z.string().default('media_tabular_extractsheet'),
        entryid: z.string(),
        arg1: z.string().exactOptional(),
      }),
    ),
  getRepositorySearchType2017BoulderElectionExpenditures: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/2017_boulder_election_expenditures',
      tags: ['type/2017_boulder_election_expenditures'],
      summary: "Search API for '2017 Boulder Election Expenditures' entry type",
      description: 'API to search for entries of type 2017 Boulder Election Expenditures',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_2017_boulder_election_expenditures.committee': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.transaction_date': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.name': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.street': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.city': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.state': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.zip': z.string().exactOptional(),
        'search.db_2017_boulder_election_expenditures.expenditure': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_2017_boulder_election_expenditures.purpose': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeAny: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/any',
      tags: ['type/any'],
      summary: "Search API for 'Any file type' entry type",
      description: 'API to search for entries of type Any file type',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeBeforeafter: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/beforeafter',
      tags: ['type/beforeafter'],
      summary: "Search API for 'Before and After Images' entry type",
      description: 'API to search for entries of type Before and After Images',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeBiblio: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/biblio',
      tags: ['type/biblio'],
      summary: "Search API for 'Bibliographic Entry' entry type",
      description: 'API to search for entries of type Bibliographic Entry',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.biblio.primary_author': z.string().exactOptional(),
        'search.biblio.type': z.string().exactOptional(),
        'search.biblio.institution': z.string().exactOptional(),
        'search.biblio.other_authors': z.string().exactOptional(),
        'search.biblio.publication': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeBioDicom: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bio_dicom',
      tags: ['type/bio_dicom'],
      summary: "Search API for 'DICOM File' entry type",
      description: 'API to search for entries of type DICOM File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeBioDicomTest: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bio_dicom_test',
      tags: ['type/bio_dicom_test'],
      summary: "Search API for 'DICOM Test File' entry type",
      description: 'API to search for entries of type DICOM Test File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.bio_dicom_test.PatientName': z.string().exactOptional(),
        'search.bio_dicom_test.PatientID': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeBioFasta: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bio_fasta',
      tags: ['type/bio_fasta'],
      summary: "Search API for 'FASTA File' entry type",
      description: 'API to search for entries of type FASTA File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeBioFastq: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bio_fastq',
      tags: ['type/bio_fastq'],
      summary: "Search API for 'FASTQ File' entry type",
      description: 'API to search for entries of type FASTQ File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeBioHmmerIndex: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bio_hmmer_index',
      tags: ['type/bio_hmmer_index'],
      summary: "Search API for 'HMMER Index File' entry type",
      description: 'API to search for entries of type HMMER Index File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeBioOmeTiff: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bio_ome_tiff',
      tags: ['type/bio_ome_tiff'],
      summary: "Search API for 'OME TIFF File' entry type",
      description: 'API to search for entries of type OME TIFF File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeBioOntologyAssay: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bio_ontology_assay',
      tags: ['type/bio_ontology_assay'],
      summary: "Search API for 'Assay' entry type",
      description: 'API to search for entries of type Assay',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeBioOntologyCohort: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bio_ontology_cohort',
      tags: ['type/bio_ontology_cohort'],
      summary: "Search API for 'Cohort' entry type",
      description: 'API to search for entries of type Cohort',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeBioOntologyPerson: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bio_ontology_person',
      tags: ['type/bio_ontology_person'],
      summary: "Search API for 'Person' entry type",
      description: 'API to search for entries of type Person',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.bio_ontology_person.gender': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeBioOntologySample: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bio_ontology_sample',
      tags: ['type/bio_ontology_sample'],
      summary: "Search API for 'Sample' entry type",
      description: 'API to search for entries of type Sample',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeBioOntologySeries: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bio_ontology_series',
      tags: ['type/bio_ontology_series'],
      summary: "Search API for 'Series' entry type",
      description: 'API to search for entries of type Series',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeBioOntologyStudy: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bio_ontology_study',
      tags: ['type/bio_ontology_study'],
      summary: "Search API for 'Study' entry type",
      description: 'API to search for entries of type Study',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeBioSam: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bio_sam',
      tags: ['type/bio_sam'],
      summary: "Search API for 'SAM Data' entry type",
      description: 'API to search for entries of type SAM Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeBioSfPdb: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bio_sf_pdb',
      tags: ['type/bio_sf_pdb'],
      summary: "Search API for 'PDB Protein File' entry type",
      description: 'API to search for entries of type PDB Protein File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeBioSra: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bio_sra',
      tags: ['type/bio_sra'],
      summary: "Search API for 'Sequence Read Archive' entry type",
      description: 'API to search for entries of type Sequence Read Archive',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeBioStockholm: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bio_stockholm',
      tags: ['type/bio_stockholm'],
      summary: "Search API for 'Stockholm File' entry type",
      description: 'API to search for entries of type Stockholm File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeBioTaxonomy: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bio_taxonomy',
      tags: ['type/bio_taxonomy'],
      summary: "Search API for 'Taxonomic Entry' entry type",
      description: 'API to search for entries of type Taxonomic Entry',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.bio_taxonomy.rank': z.string().exactOptional(),
        'search.bio_taxonomy.embl_code': z.string().exactOptional(),
        'search.bio_taxonomy.division': z.string().exactOptional(),
        'search.bio_taxonomy.inherited_div': z.stringbool().exactOptional(),
        'search.bio_taxonomy.aliases': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeBlogentry: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/blogentry',
      tags: ['type/blogentry'],
      summary: "Search API for 'Weblog Entry' entry type",
      description: 'API to search for entries of type Weblog Entry',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.blogentry.blogtext': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeBolderRentalHousing: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bolder_rental_housing',
      tags: ['type/bolder_rental_housing'],
      summary: "Search API for 'Boulder Rental Housing' entry type",
      description: 'API to search for entries of type Boulder Rental Housing',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_bolder_rental_housing.propaddr1': z.string().exactOptional(),
        'search.db_bolder_rental_housing.rentaltype': z.string().exactOptional(),
        'search.db_bolder_rental_housing.bldgtype': z.string().exactOptional(),
        'search.db_bolder_rental_housing.dwellunits': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_bolder_rental_housing.roomunits': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    ),
  getRepositorySearchTypeBookmarks: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/bookmarks',
      tags: ['type/bookmarks'],
      summary: "Search API for 'Bookmarks' entry type",
      description: 'API to search for entries of type Bookmarks',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_bookmarks.title': z.string().exactOptional(),
        'search.db_bookmarks.url': z.string().exactOptional(),
        'search.db_bookmarks.category': z.string().exactOptional(),
        'search.db_bookmarks.date': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeBostonCrime: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/boston_crime',
      tags: ['type/boston_crime'],
      summary: "Search API for 'Boston Crime' entry type",
      description: 'API to search for entries of type Boston Crime',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_boston_crime.offense': z.string().exactOptional(),
        'search.db_boston_crime.offense_code_group': z.string().exactOptional(),
        'search.db_boston_crime.offense_description': z.string().exactOptional(),
        'search.db_boston_crime.district': z.string().exactOptional(),
        'search.db_boston_crime.reporting_area': z.string().exactOptional(),
        'search.db_boston_crime.shooting': z.string().exactOptional(),
        'search.db_boston_crime.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boston_crime.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boston_crime.day_of_week': z.string().exactOptional(),
        'search.db_boston_crime.hour': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boston_crime.street': z.string().exactOptional(),
        'search.db_boston_crime.location': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeBoulder2017ElectionContributions: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/boulder_2017_election_contributions',
      tags: ['type/boulder_2017_election_contributions'],
      summary: "Search API for 'Boulder 2017 Election Contributions' entry type",
      description: 'API to search for entries of type Boulder 2017 Election Contributions',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
        'search.db_boulder_2017_election_contributions.amount': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boulder_2017_election_contributions.match_amount': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boulder_2017_election_contributions.ytd_amount': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boulder_2017_election_contributions.location': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeBoulderCampaignContributions: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/boulder_campaign_contributions',
      tags: ['type/boulder_campaign_contributions'],
      summary: "Search API for 'Boulder Campaign Contributions' entry type",
      description: 'API to search for entries of type Boulder Campaign Contributions',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
        'search.db_boulder_campaign_contributions.contribution': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boulder_campaign_contributions.contribution_type': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.anonymous': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.from_candidate': z.string().exactOptional(),
        'search.db_boulder_campaign_contributions.match': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeBoulderConsultingServices: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/boulder_consulting_services',
      tags: ['type/boulder_consulting_services'],
      summary: "Search API for 'Boulder Consulting Services Database' entry type",
      description: 'API to search for entries of type Boulder Consulting Services Database',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_boulder_consulting_services.fund': z.string().exactOptional(),
        'search.db_boulder_consulting_services.department': z.string().exactOptional(),
        'search.db_boulder_consulting_services.organization': z.string().exactOptional(),
        'search.db_boulder_consulting_services.object': z.string().exactOptional(),
        'search.db_boulder_consulting_services.project': z.string().exactOptional(),
        'search.db_boulder_consulting_services.account_description': z.string().exactOptional(),
        'search.db_boulder_consulting_services.date': z.string().exactOptional(),
        'search.db_boulder_consulting_services.amount': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boulder_consulting_services.purchase_order': z.string().exactOptional(),
        'search.db_boulder_consulting_services.vendor_name': z.string().exactOptional(),
        'search.db_boulder_consulting_services.comment': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeBoulderCountyVoterDetails: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/boulder_county_voter_details',
      tags: ['type/boulder_county_voter_details'],
      summary: "Search API for 'Boulder County Voter Details' entry type",
      description: 'API to search for entries of type Boulder County Voter Details',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
        'search.db_boulder_county_voter_details.birth_year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_boulder_county_voter_details.precinct_code': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.congressional': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.state_senate': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.state_house': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.municipality': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.city_ward_district': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.school_district': z.string().exactOptional(),
        'search.db_boulder_county_voter_details.location': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeBoulderCrimes: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/boulder_crimes',
      tags: ['type/boulder_crimes'],
      summary: "Search API for 'Boulder Crime Reports' entry type",
      description: 'API to search for entries of type Boulder Crime Reports',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_boulder_crimes.offense': z.string().exactOptional(),
        'search.db_boulder_crimes.reportdate': z.string().exactOptional(),
        'search.db_boulder_crimes.blockadd': z.string().exactOptional(),
        'search.db_boulder_crimes.location': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeBoulderEmails: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/boulder_emails',
      tags: ['type/boulder_emails'],
      summary: "Search API for 'Boulder Council Emails' entry type",
      description: 'API to search for entries of type Boulder Council Emails',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_boulder_emails.sent_from': z.string().exactOptional(),
        'search.db_boulder_emails.sent_to': z.string().exactOptional(),
        'search.db_boulder_emails.sent_cc': z.string().exactOptional(),
        'search.db_boulder_emails.received_date': z.string().exactOptional(),
        'search.db_boulder_emails.email_subject': z.string().exactOptional(),
        'search.db_boulder_emails.plain_text_body': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeBoulderEmployeeSalaries: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/boulder_employee_salaries',
      tags: ['type/boulder_employee_salaries'],
      summary: "Search API for 'Boulder Employee Salaries' entry type",
      description: 'API to search for entries of type Boulder Employee Salaries',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_boulder_employee_salaries.position_description': z.string().exactOptional(),
        'search.db_boulder_employee_salaries.department': z.string().exactOptional(),
        'search.db_boulder_employee_salaries.employee_flsa_exempt_y_n': z.string().exactOptional(),
        'search.db_boulder_employee_salaries.pay_range_min': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boulder_employee_salaries.pay_range_max': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boulder_employee_salaries.employee_hourly_pay_rate': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boulder_employee_salaries.employee_fte_in_this_position': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_boulder_employee_salaries.employee_annual_base_salary': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeCalendar: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/calendar',
      tags: ['type/calendar'],
      summary: "Search API for 'Calendar' entry type",
      description: 'API to search for entries of type Calendar',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeCampaignDonors: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/campaign_donors',
      tags: ['type/campaign_donors'],
      summary: "Search API for 'Campaign Donors' entry type",
      description: 'API to search for entries of type Campaign Donors',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_campaign_donors.committee': z.string().exactOptional(),
        'search.db_campaign_donors.amount': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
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
    ),
  getRepositorySearchTypeCampaignExpenditures: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/campaign_expenditures',
      tags: ['type/campaign_expenditures'],
      summary: "Search API for 'Campaign Expenditures' entry type",
      description: 'API to search for entries of type Campaign Expenditures',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_campaign_expenditures.committee': z.string().exactOptional(),
        'search.db_campaign_expenditures.amount': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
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
    ),
  getRepositorySearchTypeCataloglink: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/cataloglink',
      tags: ['type/cataloglink'],
      summary: "Search API for 'Catalog Link' entry type",
      description: 'API to search for entries of type Catalog Link',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeCdmGrid: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/cdm_grid',
      tags: ['type/cdm_grid'],
      summary: "Search API for 'Gridded Data File' entry type",
      description: 'API to search for entries of type Gridded Data File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeChatroom: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/chatroom',
      tags: ['type/chatroom'],
      summary: "Search API for 'Chat Room' entry type",
      description: 'API to search for entries of type Chat Room',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeColoradoWaterRights: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/colorado_water_rights',
      tags: ['type/colorado_water_rights'],
      summary: "Search API for 'Colorado Water Rights' entry type",
      description: 'API to search for entries of type Colorado Water Rights',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_colorado_water_rights.structure_name': z.string().exactOptional(),
        'search.db_colorado_water_rights.structure_type': z.string().exactOptional(),
        'search.db_colorado_water_rights.water_source': z.string().exactOptional(),
        'search.db_colorado_water_rights.county': z.string().exactOptional(),
        'search.db_colorado_water_rights.adjudication_date': z.string().exactOptional(),
        'search.db_colorado_water_rights.appropriation_date': z.string().exactOptional(),
        'search.db_colorado_water_rights.priority_no': z.string().exactOptional(),
        'search.db_colorado_water_rights.decreed_uses': z.string().exactOptional(),
        'search.db_colorado_water_rights.net_absolute': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_colorado_water_rights.net_conditional': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_colorado_water_rights.net_apex_absolute': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_colorado_water_rights.net_apex_conditional': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_colorado_water_rights.decreed_units': z.string().exactOptional(),
        'search.db_colorado_water_rights.seasonal_limits': z.string().exactOptional(),
        'search.db_colorado_water_rights.comments': z.string().exactOptional(),
        'search.db_colorado_water_rights.more_information': z.string().exactOptional(),
        'search.db_colorado_water_rights.location': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeCommitteeDonations: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/committee_donations',
      tags: ['type/committee_donations'],
      summary: "Search API for 'Committee Donations' entry type",
      description: 'API to search for entries of type Committee Donations',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_committee_donations.committee': z.string().exactOptional(),
        'search.db_committee_donations.amount': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_committee_donations.recipient': z.string().exactOptional(),
        'search.db_committee_donations.date': z.string().exactOptional(),
        'search.db_committee_donations.city': z.string().exactOptional(),
        'search.db_committee_donations.state': z.string().exactOptional(),
        'search.db_committee_donations.zip_code': z.string().exactOptional(),
        'search.db_committee_donations.employer': z.string().exactOptional(),
        'search.db_committee_donations.occupation': z.string().exactOptional(),
        'search.db_committee_donations.location': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeCommunityDatahub: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/community_datahub',
      tags: ['type/community_datahub'],
      summary: "Search API for 'Data Hub' entry type",
      description: 'API to search for entries of type Data Hub',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeCommunityResource: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/community_resource',
      tags: ['type/community_resource'],
      summary: "Search API for 'Facility' entry type",
      description: 'API to search for entries of type Facility',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.community_resource.resource_type': z.string().exactOptional(),
        'search.community_resource.address': z.string().exactOptional(),
        'search.community_resource.city': z.string().exactOptional(),
        'search.community_resource.state': z.string().exactOptional(),
        'search.community_resource.zipcode': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeConstructionPermits: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/construction_permits',
      tags: ['type/construction_permits'],
      summary: "Search API for 'Construction Permits' entry type",
      description: 'API to search for entries of type Construction Permits',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_construction_permits.address': z.string().exactOptional(),
        'search.db_construction_permits.case_status': z.string().exactOptional(),
        'search.db_construction_permits.category': z.string().exactOptional(),
        'search.db_construction_permits.building_uses_and_work_scopes': z.string().exactOptional(),
        'search.db_construction_permits.permit_types': z.string().exactOptional(),
        'search.db_construction_permits.total_project_value': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_construction_permits.total_subpermit_value': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_construction_permits.applied': z.string().exactOptional(),
        'search.db_construction_permits.approved': z.string().exactOptional(),
        'search.db_construction_permits.issued': z.string().exactOptional(),
        'search.db_construction_permits.co_date': z.string().exactOptional(),
        'search.db_construction_permits.completion_date': z.string().exactOptional(),
        'search.db_construction_permits.new_res_unit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_construction_permits.existing_res_unit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_construction_permits.affordable_hsg_unit': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_construction_permits.new_sf': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_construction_permits.remodel_sf': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    ),
  getRepositorySearchTypeContact: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/contact',
      tags: ['type/contact'],
      summary: "Search API for 'Contact List' entry type",
      description: 'API to search for entries of type Contact List',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_contact.name': z.string().exactOptional(),
        'search.db_contact.institution': z.string().exactOptional(),
        'search.db_contact.email': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeDbCoIndicators: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/db_co_indicators',
      tags: ['type/db_co_indicators'],
      summary: "Search API for 'Colorado Health Indicators' entry type",
      description: 'API to search for entries of type Colorado Health Indicators',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_db_co_indicators.geo_name': z.string().exactOptional(),
        'search.db_db_co_indicators.domain': z.string().exactOptional(),
        'search.db_db_co_indicators.subdomain': z.string().exactOptional(),
        'search.db_db_co_indicators.indicatorName': z.string().exactOptional(),
        'search.db_db_co_indicators.description': z.string().exactOptional(),
        'search.db_db_co_indicators.measure': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_db_co_indicators.location': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeEarthSatelliteLandsat: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/earth_satellite_landsat',
      tags: ['type/earth_satellite_landsat'],
      summary: "Search API for 'Landsat Satellite Data' entry type",
      description: 'API to search for entries of type Landsat Satellite Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.earth_satellite_landsat.sensor': z.string().exactOptional(),
        'search.earth_satellite_landsat.satellite': z.string().exactOptional(),
        'search.earth_satellite_landsat.wrs_path_number': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.earth_satellite_landsat.wrs_row_number': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.earth_satellite_landsat.ground_station': z.string().exactOptional(),
        'search.earth_satellite_landsat.archive_version_number': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeFaq: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/faq',
      tags: ['type/faq'],
      summary: "Search API for 'FAQ' entry type",
      description: 'API to search for entries of type FAQ',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeFecPacs: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/fec_pacs',
      tags: ['type/fec_pacs'],
      summary: "Search API for 'FEC PACs' entry type",
      description: 'API to search for entries of type FEC PACs',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_fec_pacs.committee': z.string().exactOptional(),
        'search.db_fec_pacs.total_receipts': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.beginning_cash': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.ending_cash': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.contributions_from_individuals': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.contributions_from_other_committees': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.trans_from_affiliates': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.contributions_to_other_committee': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.contributions_from_candidate': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.loans_from_candidate': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.total_loans_received': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.total_distributions': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.transfers_to_affiliates': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.refunds_to_individuals': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.refends_to_othercommittees': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.candidate_loan_repayments': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_fec_pacs.loan_repayments': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeFeccandidates: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/feccandidates',
      tags: ['type/feccandidates'],
      summary: "Search API for 'Candidates' entry type",
      description: 'API to search for entries of type Candidates',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_feccandidates.name': z.string().exactOptional(),
        'search.db_feccandidates.party': z.string().exactOptional(),
        'search.db_feccandidates.state': z.string().exactOptional(),
        'search.db_feccandidates.district': z.string().exactOptional(),
        'search.db_feccandidates.gender': z.string().exactOptional(),
        'search.db_feccandidates.beginning_cash': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.ending_cash': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.total_receipts': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.total_indivual_contributions': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.transfers_from_committees': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.transfers_to_committees': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.total_disbursements': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.contributions_from_candidate': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.loans_from_candidates': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.other_loans': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.candidate_loan_repayments': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.other_loan_repayments': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.debts_owed_by': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.contributions_from_other_committees': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.contributions_from_party_committees': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.coverage_end_date': z.string().exactOptional(),
        'search.db_feccandidates.individual_refunds': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_feccandidates.committee_refunds': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeFeed: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/feed',
      tags: ['type/feed'],
      summary: "Search API for 'RSS/ATOM Feed' entry type",
      description: 'API to search for entries of type RSS/ATOM Feed',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeFile: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/file',
      tags: ['type/file'],
      summary: "Search API for 'File' entry type",
      description: 'API to search for entries of type File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeFitsData: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/fits_data',
      tags: ['type/fits_data'],
      summary: "Search API for 'FITS Data File' entry type",
      description: 'API to search for entries of type FITS Data File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.fits_data.origin': z.string().exactOptional(),
        'search.fits_data.telescope': z.string().exactOptional(),
        'search.fits_data.instrument': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeFtp: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/ftp',
      tags: ['type/ftp'],
      summary: "Search API for 'Remote FTP File View' entry type",
      description: 'API to search for entries of type Remote FTP File View',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeGadgetsCountdown: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/gadgets_countdown',
      tags: ['type/gadgets_countdown'],
      summary: "Search API for 'Countdown' entry type",
      description: 'API to search for entries of type Countdown',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeGadgetsStock: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/gadgets_stock',
      tags: ['type/gadgets_stock'],
      summary: "Search API for 'Stock Ticker' entry type",
      description: 'API to search for entries of type Stock Ticker',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeGadgetsWeather: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/gadgets_weather',
      tags: ['type/gadgets_weather'],
      summary: "Search API for 'Weather' entry type",
      description: 'API to search for entries of type Weather',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeGazeteerCensusTracts: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/gazeteer_census_tracts',
      tags: ['type/gazeteer_census_tracts'],
      summary: "Search API for 'Census Tracts' entry type",
      description: 'API to search for entries of type Census Tracts',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_gazeteer_census_tracts.state': z.string().exactOptional(),
        'search.db_gazeteer_census_tracts.state_fips': z.string().exactOptional(),
        'search.db_gazeteer_census_tracts.county_name': z.string().exactOptional(),
        'search.db_gazeteer_census_tracts.county_fips': z.string().exactOptional(),
        'search.db_gazeteer_census_tracts.census_tract_id': z.string().exactOptional(),
        'search.db_gazeteer_census_tracts.full_census_tract_id': z.string().exactOptional(),
        'search.db_gazeteer_census_tracts.land_area': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_gazeteer_census_tracts.water_area': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_gazeteer_census_tracts.location': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeGazeteerCounties: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/gazeteer_counties',
      tags: ['type/gazeteer_counties'],
      summary: "Search API for 'Census Gazeteer Counties' entry type",
      description: 'API to search for entries of type Census Gazeteer Counties',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_gazeteer_counties.state_abbreviation': z.string().exactOptional(),
        'search.db_gazeteer_counties.state_fips': z.string().exactOptional(),
        'search.db_gazeteer_counties.county_fips': z.string().exactOptional(),
        'search.db_gazeteer_counties.full_county_fips': z.string().exactOptional(),
        'search.db_gazeteer_counties.county_name': z.string().exactOptional(),
        'search.db_gazeteer_counties.area_land': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_gazeteer_counties.area_water': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_gazeteer_counties.location': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeGeoGeojson: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/geo_geojson',
      tags: ['type/geo_ge'],
      summary: "Search API for 'GeoJson File' entry type",
      description: 'API to search for entries of type GeoJson File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeGeoGeotiff: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/geo_geotiff',
      tags: ['type/geo_geotiff'],
      summary: "Search API for 'GeoTIFF' entry type",
      description: 'API to search for entries of type GeoTIFF',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeGeoGpx: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/geo_gpx',
      tags: ['type/geo_gpx'],
      summary: "Search API for 'GPX GPS File' entry type",
      description: 'API to search for entries of type GPX GPS File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.geo_gpx.distance': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.geo_gpx.total_time': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.geo_gpx.moving_time': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.geo_gpx.speed': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.geo_gpx.elevation_gain': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.geo_gpx.elevation_loss': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeGeoHdf5: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/geo_hdf5',
      tags: ['type/geo_hdf5'],
      summary: "Search API for 'HDF5 File' entry type",
      description: 'API to search for entries of type HDF5 File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeGeoKml: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/geo_kml',
      tags: ['type/geo_kml'],
      summary: "Search API for 'KML/KMZ File' entry type",
      description: 'API to search for entries of type KML/KMZ File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeGeoShapefile: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/geo_shapefile',
      tags: ['type/geo_shapefile'],
      summary: "Search API for 'Shapefile' entry type",
      description: 'API to search for entries of type Shapefile',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeGeoShapefileFips: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/geo_shapefile_fips',
      tags: ['type/geo_shapefile_fips'],
      summary: "Search API for 'Shapefile with FIPS Code' entry type",
      description: 'API to search for entries of type Shapefile with FIPS Code',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeGlossary: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/glossary',
      tags: ['type/glossary'],
      summary: "Search API for 'Glossary' entry type",
      description: 'API to search for entries of type Glossary',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeGridaggregation: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/gridaggregation',
      tags: ['type/gridaggregation'],
      summary: "Search API for 'Grid Aggregation' entry type",
      description: 'API to search for entries of type Grid Aggregation',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeGroup: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/group',
      tags: ['type/group'],
      summary: "Search API for 'Folder' entry type",
      description: 'API to search for entries of type Folder',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeHipchatGroup: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/hipchat_group',
      tags: ['type/hipchat_group'],
      summary: "Search API for 'HipChat Group' entry type",
      description: 'API to search for entries of type HipChat Group',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeHomepage: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/homepage',
      tags: ['type/homepage'],
      summary: "Search API for 'Home Page' entry type",
      description: 'API to search for entries of type Home Page',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeIncident: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/incident',
      tags: ['type/incident'],
      summary: "Search API for 'Incident' entry type",
      description: 'API to search for entries of type Incident',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.incident.incidenttype': z.string().exactOptional(),
        'search.incident.cause': z.string().exactOptional(),
        'search.incident.state': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeJeopardy: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/jeopardy',
      tags: ['type/jeopardy'],
      summary: "Search API for 'Jeopardy' entry type",
      description: 'API to search for entries of type Jeopardy',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_jeopardy.question': z.string().exactOptional(),
        'search.db_jeopardy.answer': z.string().exactOptional(),
        'search.db_jeopardy.round': z.string().exactOptional(),
        'search.db_jeopardy.category': z.string().exactOptional(),
        'search.db_jeopardy.air_date': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeLatlonimage: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/latlonimage',
      tags: ['type/latlonimage'],
      summary: "Search API for 'Lat-Lon Image' entry type",
      description: 'API to search for entries of type Lat-Lon Image',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeLidarCollection: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/lidar_collection',
      tags: ['type/lidar_collection'],
      summary: "Search API for 'LiDAR Collection' entry type",
      description: 'API to search for entries of type LiDAR Collection',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeLidarLas: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/lidar_las',
      tags: ['type/lidar_las'],
      summary: "Search API for 'LAS Lidar Data' entry type",
      description: 'API to search for entries of type LAS Lidar Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeLidarLvis: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/lidar_lvis',
      tags: ['type/lidar_lvis'],
      summary: "Search API for 'LVIS Lidar Data' entry type",
      description: 'API to search for entries of type LVIS Lidar Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeLink: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/link',
      tags: ['type/link'],
      summary: "Search API for 'Link' entry type",
      description: 'API to search for entries of type Link',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeLocalfiles: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/localfiles',
      tags: ['type/localfiles'],
      summary: "Search API for 'Server Side Files' entry type",
      description: 'API to search for entries of type Server Side Files',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeLocations: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/locations',
      tags: ['type/locations'],
      summary: "Search API for 'Locations' entry type",
      description: 'API to search for entries of type Locations',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_locations.name': z.string().exactOptional(),
        'search.db_locations.type': z.string().exactOptional(),
        'search.db_locations.location': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeMapGooglemap: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/map_googlemap',
      tags: ['type/map_googlemap'],
      summary: "Search API for 'Google Map URL' entry type",
      description: 'API to search for entries of type Google Map URL',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeMediaAudiofile: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/media_audiofile',
      tags: ['type/media_audiofile'],
      summary: "Search API for 'Audio File' entry type",
      description: 'API to search for entries of type Audio File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeMediaImageloop: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/media_imageloop',
      tags: ['type/media_imageloop'],
      summary: "Search API for 'Image Loop' entry type",
      description: 'API to search for entries of type Image Loop',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeMediaPhotoalbum: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/media_photoalbum',
      tags: ['type/media_photoalbum'],
      summary: "Search API for 'Photo Album' entry type",
      description: 'API to search for entries of type Photo Album',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeMediaVideoChannel: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/media_video_channel',
      tags: ['type/media_video_channel'],
      summary: "Search API for 'Video Channel' entry type",
      description: 'API to search for entries of type Video Channel',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeMediaVideoQuicktime: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/media_video_quicktime',
      tags: ['type/media_video_quicktime'],
      summary: "Search API for 'Quicktime Video' entry type",
      description: 'API to search for entries of type Quicktime Video',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeMediaYoutubevideo: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/media_youtubevideo',
      tags: ['type/media_youtubevideo'],
      summary: "Search API for 'YouTube Video' entry type",
      description: 'API to search for entries of type YouTube Video',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeNotes: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/notes',
      tags: ['type/notes'],
      summary: "Search API for 'Notes' entry type",
      description: 'API to search for entries of type Notes',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_notes.note': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeNotesJsonfile: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/notes_jsonfile',
      tags: ['type/notes_jsonfile'],
      summary: "Search API for 'Json File' entry type",
      description: 'API to search for entries of type Json File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeNotesNote: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/notes_note',
      tags: ['type/notes_note'],
      summary: "Search API for 'Note' entry type",
      description: 'API to search for entries of type Note',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeNotesNotebook: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/notes_notebook',
      tags: ['type/notes_notebook'],
      summary: "Search API for 'Notebook' entry type",
      description: 'API to search for entries of type Notebook',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeNwsfeed: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/nwsfeed',
      tags: ['type/nwsfeed'],
      summary: "Search API for 'NWS Forecast Feed' entry type",
      description: 'API to search for entries of type NWS Forecast Feed',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeOpendaplink: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/opendaplink',
      tags: ['type/opendaplink'],
      summary: "Search API for 'OPeNDAP Link' entry type",
      description: 'API to search for entries of type OPeNDAP Link',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeOwlClass: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/owl.class',
      tags: ['type/owl.class'],
      summary: "Search API for 'OWL Class' entry type",
      description: 'API to search for entries of type OWL Class',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeOwlOntology: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/owl.ontology',
      tags: ['type/owl.ontology'],
      summary: "Search API for 'OWL Ontology' entry type",
      description: 'API to search for entries of type OWL Ontology',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypePasteitentry: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/pasteitentry',
      tags: ['type/pasteitentry'],
      summary: "Search API for 'Paste Text Entry' entry type",
      description: 'API to search for entries of type Paste Text Entry',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypePointText: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/point_text',
      tags: ['type/point_text'],
      summary: "Search API for 'Text Point Data' entry type",
      description: 'API to search for entries of type Text Point Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypePoliceStopData: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/police_stop_data',
      tags: ['type/police_stop_data'],
      summary: "Search API for 'Police Stop Data' entry type",
      description: 'API to search for entries of type Police Stop Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_police_stop_data.race': z.string().exactOptional(),
        'search.db_police_stop_data.ethnicity': z.string().exactOptional(),
        'search.db_police_stop_data.sex': z.string().exactOptional(),
        'search.db_police_stop_data.minutes': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_police_stop_data.date': z.string().exactOptional(),
        'search.db_police_stop_data.address': z.string().exactOptional(),
        'search.db_police_stop_data.resident': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypePoll: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/poll',
      tags: ['type/poll'],
      summary: "Search API for 'Poll' entry type",
      description: 'API to search for entries of type Poll',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectCampaign: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_campaign',
      tags: ['type/project_campaign'],
      summary: "Search API for 'Campaign' entry type",
      description: 'API to search for entries of type Campaign',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectCasestudy: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_casestudy',
      tags: ['type/project_casestudy'],
      summary: "Search API for 'Case Study' entry type",
      description: 'API to search for entries of type Case Study',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_casestudy.intended_use': z.string().exactOptional(),
        'search.project_casestudy.location': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectContribution: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_contribution',
      tags: ['type/project_contribution'],
      summary: "Search API for 'Research Contribution' entry type",
      description: 'API to search for entries of type Research Contribution',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectDataformat: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_dataformat',
      tags: ['type/project_dataformat'],
      summary: "Search API for 'Data Format' entry type",
      description: 'API to search for entries of type Data Format',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_dataformat.data_type': z.string().exactOptional(),
        'search.project_dataformat.field': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectDataset: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_dataset',
      tags: ['type/project_dataset'],
      summary: "Search API for 'Dataset' entry type",
      description: 'API to search for entries of type Dataset',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_dataset.dataset_id': z.string().exactOptional(),
        'search.project_dataset.data_type': z.string().exactOptional(),
        'search.project_dataset.data_level': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectDeployment: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_deployment',
      tags: ['type/project_deployment'],
      summary: "Search API for 'Deployment' entry type",
      description: 'API to search for entries of type Deployment',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectExperiment: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_experiment',
      tags: ['type/project_experiment'],
      summary: "Search API for 'Experiment' entry type",
      description: 'API to search for entries of type Experiment',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectFieldnote: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_fieldnote',
      tags: ['type/project_fieldnote'],
      summary: "Search API for 'Field Note' entry type",
      description: 'API to search for entries of type Field Note',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectGpsControlpoints: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_gps_controlpoints',
      tags: ['type/project_gps_controlpoints'],
      summary: "Search API for 'Control Points File' entry type",
      description: 'API to search for entries of type Control Points File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectGpsRaw: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_gps_raw',
      tags: ['type/project_gps_raw'],
      summary: "Search API for 'Raw GPS File' entry type",
      description: 'API to search for entries of type Raw GPS File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectGpsRinex: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_gps_rinex',
      tags: ['type/project_gps_rinex'],
      summary: "Search API for 'RINEX File' entry type",
      description: 'API to search for entries of type RINEX File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectInstrument: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_instrument',
      tags: ['type/project_instrument'],
      summary: "Search API for 'Instrument Data Collection' entry type",
      description: 'API to search for entries of type Instrument Data Collection',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectLearningResource: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_learning_resource',
      tags: ['type/project_learning_resource'],
      summary: "Search API for 'Teaching Resource' entry type",
      description: 'API to search for entries of type Teaching Resource',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_learning_resource.topic': z.string().exactOptional(),
        'search.project_learning_resource.grade_level': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectMeeting: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_meeting',
      tags: ['type/project_meeting'],
      summary: "Search API for 'Meeting' entry type",
      description: 'API to search for entries of type Meeting',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_meeting.topic': z.string().exactOptional(),
        'search.project_meeting.location': z.string().exactOptional(),
        'search.project_meeting.participants': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectOrganization: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_organization',
      tags: ['type/project_organization'],
      summary: "Search API for 'Organization' entry type",
      description: 'API to search for entries of type Organization',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_organization.organization_type': z.string().exactOptional(),
        'search.project_organization.status': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectProgram: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_program',
      tags: ['type/project_program'],
      summary: "Search API for 'Program' entry type",
      description: 'API to search for entries of type Program',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectProject: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_project',
      tags: ['type/project_project'],
      summary: "Search API for 'Project' entry type",
      description: 'API to search for entries of type Project',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectService: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_service',
      tags: ['type/project_service'],
      summary: "Search API for 'Data Access Service' entry type",
      description: 'API to search for entries of type Data Access Service',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_service.service_type': z.string().exactOptional(),
        'search.project_service.provider': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectSite: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_site',
      tags: ['type/project_site'],
      summary: "Search API for 'Site' entry type",
      description: 'API to search for entries of type Site',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_site.short_name': z.string().exactOptional(),
        'search.project_site.site_type': z.string().exactOptional(),
        'search.project_site.status': z.string().exactOptional(),
        'search.project_site.network': z.string().exactOptional(),
        'search.project_site.country': z.string().exactOptional(),
        'search.project_site.state': z.string().exactOptional(),
        'search.project_site.county': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectSoftwarepackage: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_softwarepackage',
      tags: ['type/project_softwarepackage'],
      summary: "Search API for 'Software Tool' entry type",
      description: 'API to search for entries of type Software Tool',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_softwarepackage.software_use': z.string().exactOptional(),
        'search.project_softwarepackage.software_type': z.string().exactOptional(),
        'search.project_softwarepackage.domain': z.string().exactOptional(),
        'search.project_softwarepackage.platform': z.string().exactOptional(),
        'search.project_softwarepackage.license': z.string().exactOptional(),
        'search.project_softwarepackage.status': z.string().exactOptional(),
        'search.project_softwarepackage.capabilities': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectStandardName: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_standard_name',
      tags: ['type/project_standard_name'],
      summary: "Search API for 'Standard Parameter Name' entry type",
      description: 'API to search for entries of type Standard Parameter Name',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_standard_name.unit': z.string().exactOptional(),
        'search.project_standard_name.aliases': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectSurveylocation: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_surveylocation',
      tags: ['type/project_surveylocation'],
      summary: "Search API for 'Survey Location' entry type",
      description: 'API to search for entries of type Survey Location',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectTerm: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_term',
      tags: ['type/project_term'],
      summary: "Search API for 'Vocabulary Term' entry type",
      description: 'API to search for entries of type Vocabulary Term',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.project_term.value': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectVisit: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_visit',
      tags: ['type/project_visit'],
      summary: "Search API for 'Site Visit' entry type",
      description: 'API to search for entries of type Site Visit',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeProjectVocabulary: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/project_vocabulary',
      tags: ['type/project_vocabulary'],
      summary: "Search API for 'Vocabulary' entry type",
      description: 'API to search for entries of type Vocabulary',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypePropertySales: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/property_sales',
      tags: ['type/property_sales'],
      summary: "Search API for 'Property Sales' entry type",
      description: 'API to search for entries of type Property Sales',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_property_sales.property_address': z.string().exactOptional(),
        'search.db_property_sales.city': z.string().exactOptional(),
        'search.db_property_sales.zipcode': z.string().exactOptional(),
        'search.db_property_sales.sale_price': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_property_sales.sale_date': z.string().exactOptional(),
        'search.db_property_sales.seller': z.string().exactOptional(),
        'search.db_property_sales.buyer': z.string().exactOptional(),
        'search.db_property_sales.type': z.string().exactOptional(),
        'search.db_property_sales.building_description': z.string().exactOptional(),
        'search.db_property_sales.building_design': z.string().exactOptional(),
        'search.db_property_sales.subdivision': z.string().exactOptional(),
        'search.db_property_sales.location': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypePropertydb: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/propertydb',
      tags: ['type/propertydb'],
      summary: "Search API for 'Property Database' entry type",
      description: 'API to search for entries of type Property Database',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_propertydb.property_id': z.string().exactOptional(),
        'search.db_propertydb.owner': z.string().exactOptional(),
        'search.db_propertydb.address': z.string().exactOptional(),
        'search.db_propertydb.city': z.string().exactOptional(),
        'search.db_propertydb.state': z.string().exactOptional(),
        'search.db_propertydb.value': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_propertydb.building_type': z.string().exactOptional(),
        'search.db_propertydb.house_size': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_propertydb.lot_sqft': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_propertydb.lot_acres': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_propertydb.price_sqft': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_propertydb.location': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypePythonNotebook: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/python_notebook',
      tags: ['type/python_notebook'],
      summary: "Search API for 'IPython Notebook file' entry type",
      description: 'API to search for entries of type IPython Notebook file',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeSlackTeam: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/slack_team',
      tags: ['type/slack_team'],
      summary: "Search API for 'Slack Team' entry type",
      description: 'API to search for entries of type Slack Team',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeStatusboard: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/statusboard',
      tags: ['type/statusboard'],
      summary: "Search API for 'Status Board' entry type",
      description: 'API to search for entries of type Status Board',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_statusboard.what': z.string().exactOptional(),
        'search.db_statusboard.status': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeSunrisesunset: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/sunrisesunset',
      tags: ['type/sunrisesunset'],
      summary: "Search API for 'Sunrise/Sunset Display' entry type",
      description: 'API to search for entries of type Sunrise/Sunset Display',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTasks: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/tasks',
      tags: ['type/tasks'],
      summary: "Search API for 'Tasks' entry type",
      description: 'API to search for entries of type Tasks',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_tasks.title': z.string().exactOptional(),
        'search.db_tasks.priority': z.string().exactOptional(),
        'search.db_tasks.status': z.string().exactOptional(),
        'search.db_tasks.complete': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_tasks.assignedto': z.string().exactOptional(),
        'search.db_tasks.startdate': z.string().exactOptional(),
        'search.db_tasks.enddate': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTmdbmovies: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/tmdbmovies',
      tags: ['type/tmdbmovies'],
      summary: "Search API for 'Tmdb Movies' entry type",
      description: 'API to search for entries of type Tmdb Movies',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_tmdbmovies.original_title': z.string().exactOptional(),
        'search.db_tmdbmovies.overview': z.string().exactOptional(),
        'search.db_tmdbmovies.budget': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_tmdbmovies.genres': z.string().exactOptional(),
        'search.db_tmdbmovies.homepage': z.string().exactOptional(),
        'search.db_tmdbmovies.movie_id': z.string().exactOptional(),
        'search.db_tmdbmovies.keywords': z.string().exactOptional(),
        'search.db_tmdbmovies.original_language': z.string().exactOptional(),
        'search.db_tmdbmovies.popularity': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_tmdbmovies.production_companies': z.string().exactOptional(),
        'search.db_tmdbmovies.production_countries': z.string().exactOptional(),
        'search.db_tmdbmovies.release_date': z.string().exactOptional(),
        'search.db_tmdbmovies.revenue': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_tmdbmovies.runtime': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_tmdbmovies.spoken_languages': z.string().exactOptional(),
        'search.db_tmdbmovies.status': z.string().exactOptional(),
        'search.db_tmdbmovies.tagline': z.string().exactOptional(),
        'search.db_tmdbmovies.title': z.string().exactOptional(),
        'search.db_tmdbmovies.vote_average': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_tmdbmovies.vote_count': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTodo: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/todo',
      tags: ['type/todo'],
      summary: "Search API for 'Todo' entry type",
      description: 'API to search for entries of type Todo',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_todo.checked': z.stringbool().exactOptional(),
        'search.db_todo.title': z.string().exactOptional(),
        'search.db_todo.category': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTripEvent: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/trip_event',
      tags: ['type/trip_event'],
      summary: "Search API for 'Event' entry type",
      description: 'API to search for entries of type Event',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTripFlight: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/trip_flight',
      tags: ['type/trip_flight'],
      summary: "Search API for 'Flight Leg' entry type",
      description: 'API to search for entries of type Flight Leg',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTripHotel: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/trip_hotel',
      tags: ['type/trip_hotel'],
      summary: "Search API for 'Lodging' entry type",
      description: 'API to search for entries of type Lodging',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTripReport: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/trip_report',
      tags: ['type/trip_report'],
      summary: "Search API for 'Trip Report' entry type",
      description: 'API to search for entries of type Trip Report',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTripTrip: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/trip_trip',
      tags: ['type/trip_trip'],
      summary: "Search API for 'Trip' entry type",
      description: 'API to search for entries of type Trip',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeAwcMetar: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_awc_metar',
      tags: ['type/type_awc_metar'],
      summary: "Search API for 'AWC Weather Observations' entry type",
      description: 'API to search for entries of type AWC Weather Observations',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_awc_metar.site_id': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeBizStockseries: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_biz_stockseries',
      tags: ['type/type_biz_stockseries'],
      summary: "Search API for 'Stock Ticker Data' entry type",
      description: 'API to search for entries of type Stock Ticker Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeBlsSeries: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_bls_series',
      tags: ['type/type_bls_series'],
      summary: "Search API for 'BLS Series' entry type",
      description: 'API to search for entries of type BLS Series',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_bls_series.survey_name': z.string().exactOptional(),
        'search.type_bls_series.measure_data_type': z.string().exactOptional(),
        'search.type_bls_series.industry': z.string().exactOptional(),
        'search.type_bls_series.sector': z.string().exactOptional(),
        'search.type_bls_series.area': z.string().exactOptional(),
        'search.type_bls_series.item': z.string().exactOptional(),
        'search.type_bls_series.seasonality': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeBlsSurvey: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_bls_survey',
      tags: ['type/type_bls_survey'],
      summary: "Search API for 'BLS Survey' entry type",
      description: 'API to search for entries of type BLS Survey',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeCensusAcs: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_census_acs',
      tags: ['type/type_census_acs'],
      summary: "Search API for 'US Census ACS Data' entry type",
      description: 'API to search for entries of type US Census ACS Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_census_acs.fields': z.string().exactOptional(),
        'search.type_census_acs.for_type': z.string().exactOptional(),
        'search.type_census_acs.in_type1': z.string().exactOptional(),
        'search.type_census_acs.in_type2': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeDaymet: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_daymet',
      tags: ['type/type_daymet'],
      summary: "Search API for 'Daymet Daily Weather' entry type",
      description: 'API to search for entries of type Daymet Daily Weather',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeDbTable: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_db_table',
      tags: ['type/type_db_table'],
      summary: "Search API for 'Database Table' entry type",
      description: 'API to search for entries of type Database Table',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeDocumentCsv: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_document_csv',
      tags: ['type/type_document_csv'],
      summary: "Search API for 'CSV File' entry type",
      description: 'API to search for entries of type CSV File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeDocumentDoc: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_document_doc',
      tags: ['type/type_document_doc'],
      summary: "Search API for 'Word File' entry type",
      description: 'API to search for entries of type Word File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeDocumentHtml: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_document_html',
      tags: ['type/type_document_html'],
      summary: "Search API for 'HTML File' entry type",
      description: 'API to search for entries of type HTML File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeDocumentPdf: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_document_pdf',
      tags: ['type/type_document_pdf'],
      summary: "Search API for 'PDF File' entry type",
      description: 'API to search for entries of type PDF File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeDocumentPpt: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_document_ppt',
      tags: ['type/type_document_ppt'],
      summary: "Search API for 'Powerpoint File' entry type",
      description: 'API to search for entries of type Powerpoint File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeDocumentXls: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_document_xls',
      tags: ['type/type_document_xls'],
      summary: "Search API for 'Excel File' entry type",
      description: 'API to search for entries of type Excel File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeDrilsdownCasestudy: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_drilsdown_casestudy',
      tags: ['type/type_drilsdown_casestudy'],
      summary: "Search API for 'Drilsdown Case Study' entry type",
      description: 'API to search for entries of type Drilsdown Case Study',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeEdgarFiling: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_edgar_filing',
      tags: ['type/type_edgar_filing'],
      summary: "Search API for 'SEC EDGAR Filing' entry type",
      description: 'API to search for entries of type SEC EDGAR Filing',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_edgar_filing.form_type': z.string().exactOptional(),
        'search.type_edgar_filing.company_name': z.string().exactOptional(),
        'search.type_edgar_filing.cik_number': z.string().exactOptional(),
        'search.type_edgar_filing.standard_industrial_classification': z.string().exactOptional(),
        'search.type_edgar_filing.irs_number': z.string().exactOptional(),
        'search.type_edgar_filing.state': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeEiaCategory: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_eia_category',
      tags: ['type/type_eia_category'],
      summary: "Search API for 'EIA Category' entry type",
      description: 'API to search for entries of type EIA Category',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeEiaSeries: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_eia_series',
      tags: ['type/type_eia_series'],
      summary: "Search API for 'EIA Series' entry type",
      description: 'API to search for entries of type EIA Series',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeEsriFeatureserver: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_esri_featureserver',
      tags: ['type/type_esri_featureserver'],
      summary: "Search API for 'ESRI Feature Server' entry type",
      description: 'API to search for entries of type ESRI Feature Server',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeEsriGeometryserver: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_esri_geometryserver',
      tags: ['type/type_esri_geometryserver'],
      summary: "Search API for 'ESRI Geometry Server' entry type",
      description: 'API to search for entries of type ESRI Geometry Server',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeEsriGpserver: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_esri_gpserver',
      tags: ['type/type_esri_gpserver'],
      summary: "Search API for 'ESRI GP Server' entry type",
      description: 'API to search for entries of type ESRI GP Server',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeEsriImageserver: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_esri_imageserver',
      tags: ['type/type_esri_imageserver'],
      summary: "Search API for 'ESRI Image Server' entry type",
      description: 'API to search for entries of type ESRI Image Server',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeEsriLayer: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_esri_layer',
      tags: ['type/type_esri_layer'],
      summary: "Search API for 'ESRI Layer' entry type",
      description: 'API to search for entries of type ESRI Layer',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_esri_layer.layer_type': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeEsriMapserver: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_esri_mapserver',
      tags: ['type/type_esri_mapserver'],
      summary: "Search API for 'ESRI Map Server' entry type",
      description: 'API to search for entries of type ESRI Map Server',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeEsriRestfolder: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_esri_restfolder',
      tags: ['type/type_esri_restfolder'],
      summary: "Search API for 'ESRI Services Folder' entry type",
      description: 'API to search for entries of type ESRI Services Folder',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeEsriRestserver: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_esri_restserver',
      tags: ['type/type_esri_restserver'],
      summary: "Search API for 'ESRI Web Server' entry type",
      description: 'API to search for entries of type ESRI Web Server',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeEsriRestservice: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_esri_restservice',
      tags: ['type/type_esri_restservice'],
      summary: "Search API for 'ESRI Rest Service' entry type",
      description: 'API to search for entries of type ESRI Rest Service',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeExtremes: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_extremes',
      tags: ['type/type_extremes'],
      summary: "Search API for 'NOAA Extremes Data' entry type",
      description: 'API to search for entries of type NOAA Extremes Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_extremes.region': z.string().exactOptional(),
        'search.type_extremes.variable': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeFredCategory: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_fred_category',
      tags: ['type/type_fred_category'],
      summary: "Search API for 'FRED Category' entry type",
      description: 'API to search for entries of type FRED Category',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeFredSeries: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_fred_series',
      tags: ['type/type_fred_series'],
      summary: "Search API for 'FRED Series' entry type",
      description: 'API to search for entries of type FRED Series',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeGtfsAgency: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_gtfs_agency',
      tags: ['type/type_gtfs_agency'],
      summary: "Search API for 'Transit Agency' entry type",
      description: 'API to search for entries of type Transit Agency',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeGtfsRoute: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_gtfs_route',
      tags: ['type/type_gtfs_route'],
      summary: "Search API for 'Transit Route' entry type",
      description: 'API to search for entries of type Transit Route',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_gtfs_route.route_id': z.string().exactOptional(),
        'search.type_gtfs_route.stop_names': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeGtfsRoutes: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_gtfs_routes',
      tags: ['type/type_gtfs_routes'],
      summary: "Search API for 'Transit Route Collection' entry type",
      description: 'API to search for entries of type Transit Route Collection',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeGtfsStop: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_gtfs_stop',
      tags: ['type/type_gtfs_stop'],
      summary: "Search API for 'Transit Stop' entry type",
      description: 'API to search for entries of type Transit Stop',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_gtfs_stop.stop_id': z.string().exactOptional(),
        'search.type_gtfs_stop.stop_code': z.string().exactOptional(),
        'search.type_gtfs_stop.zone_id': z.string().exactOptional(),
        'search.type_gtfs_stop.location_type': z.string().exactOptional(),
        'search.type_gtfs_stop.wheelchair_boarding': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeGtfsStops: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_gtfs_stops',
      tags: ['type/type_gtfs_stops'],
      summary: "Search API for 'Transit Stop Collection' entry type",
      description: 'API to search for entries of type Transit Stop Collection',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeGtfsTrip: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_gtfs_trip',
      tags: ['type/type_gtfs_trip'],
      summary: "Search API for 'Transit Trip' entry type",
      description: 'API to search for entries of type Transit Trip',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_gtfs_trip.trip_id': z.string().exactOptional(),
        'search.type_gtfs_trip.stop_ids': z.string().exactOptional(),
        'search.type_gtfs_trip.wheelchair_accessible': z.string().exactOptional(),
        'search.type_gtfs_trip.bikes_allowed': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeHazarddata: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_hazarddata',
      tags: ['type/type_hazarddata'],
      summary: "Search API for 'Hazard Data' entry type",
      description: 'API to search for entries of type Hazard Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_hazarddata.source': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeHydroColorado: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_hydro_colorado',
      tags: ['type/type_hydro_colorado'],
      summary: "Search API for 'Colorado DNR Stream Gage' entry type",
      description: 'API to search for entries of type Colorado DNR Stream Gage',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_hydro_colorado.site_id': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeIdvBundle: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_idv_bundle',
      tags: ['type/type_idv_bundle'],
      summary: "Search API for 'IDV Bundle' entry type",
      description: 'API to search for entries of type IDV Bundle',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeImage: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_image',
      tags: ['type/type_image'],
      summary: "Search API for 'Image' entry type",
      description: 'API to search for entries of type Image',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeImageAirport: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_image_airport',
      tags: ['type/type_image_airport'],
      summary: "Search API for 'Airport Image' entry type",
      description: 'API to search for entries of type Airport Image',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeImageWebcam: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_image_webcam',
      tags: ['type/type_image_webcam'],
      summary: "Search API for 'Webcam' entry type",
      description: 'API to search for entries of type Webcam',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeMb: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_mb',
      tags: ['type/type_mb'],
      summary: "Search API for 'MB Bathymetry' entry type",
      description: 'API to search for entries of type MB Bathymetry',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeMbCollection: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_mb_collection',
      tags: ['type/type_mb_collection'],
      summary: "Search API for 'Bathymetry Collection' entry type",
      description: 'API to search for entries of type Bathymetry Collection',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeMbPointBasic: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_mb_point_basic',
      tags: ['type/type_mb_point_basic'],
      summary: "Search API for 'Basic MB point file' entry type",
      description: 'API to search for entries of type Basic MB point file',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeMetametaDictionary: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_metameta_dictionary',
      tags: ['type/type_metameta_dictionary'],
      summary: "Search API for 'Metadata Dictionary' entry type",
      description: 'API to search for entries of type Metadata Dictionary',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_metameta_dictionary.field_index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_metameta_dictionary.dictionary_type': z.string().exactOptional(),
        'search.type_metameta_dictionary.short_name': z.string().exactOptional(),
        'search.type_metameta_dictionary.super_type': z.string().exactOptional(),
        'search.type_metameta_dictionary.isgroup': z.stringbool().exactOptional(),
        'search.type_metameta_dictionary.handler_class': z.string().exactOptional(),
        'search.type_metameta_dictionary.properties': z.string().exactOptional(),
        'search.type_metameta_dictionary.wiki_text': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeMetametaField: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_metameta_field',
      tags: ['type/type_metameta_field'],
      summary: "Search API for 'Metadata Field' entry type",
      description: 'API to search for entries of type Metadata Field',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_metameta_field.field_index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_metameta_field.field_id': z.string().exactOptional(),
        'search.type_metameta_field.datatype': z.string().exactOptional(),
        'search.type_metameta_field.enumeration_values': z.string().exactOptional(),
        'search.type_metameta_field.properties': z.string().exactOptional(),
        'search.type_metameta_field.database_column_size': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_metameta_field.missing': z.string().exactOptional(),
        'search.type_metameta_field.unit': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeNasaames: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_nasaames',
      tags: ['type/type_nasaames'],
      summary: "Search API for 'NASA AMES File' entry type",
      description: 'API to search for entries of type NASA AMES File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeNcss: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_ncss',
      tags: ['type/type_ncss'],
      summary: "Search API for 'NetCDF Point Subset' entry type",
      description: 'API to search for entries of type NetCDF Point Subset',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeNitf: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_nitf',
      tags: ['type/type_nitf'],
      summary: "Search API for 'NITF File' entry type",
      description: 'API to search for entries of type NITF File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointAmerifluxLevel2: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_ameriflux_level2',
      tags: ['type/type_point_ameriflux_level2'],
      summary: "Search API for 'Ameriflux Level 2 CSV File' entry type",
      description: 'API to search for entries of type Ameriflux Level 2 CSV File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_ameriflux_level2.site_id': z.string().exactOptional(),
        'search.type_point_ameriflux_level2.contact': z.string().exactOptional(),
        'search.type_point_ameriflux_level2.ecosystem_type': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointAmrcFinal: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_amrc_final',
      tags: ['type/type_point_amrc_final'],
      summary: "Search API for 'AMRC Final QC Data' entry type",
      description: 'API to search for entries of type AMRC Final QC Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_amrc_final.site_id': z.string().exactOptional(),
        'search.type_point_amrc_final.site_name': z.string().exactOptional(),
        'search.type_point_amrc_final.argos_id': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointAmrcFreewave: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_amrc_freewave',
      tags: ['type/type_point_amrc_freewave'],
      summary: "Search API for 'AMRC Freewave  Data' entry type",
      description: 'API to search for entries of type AMRC Freewave  Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_amrc_freewave.station_name': z.string().exactOptional(),
        'search.type_point_amrc_freewave.format': z.string().exactOptional(),
        'search.type_point_amrc_freewave.datalogger_model': z.string().exactOptional(),
        'search.type_point_amrc_freewave.datalogger_serial': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointCzo: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_czo',
      tags: ['type/type_point_czo'],
      summary: "Search API for 'CZO Display File Format' entry type",
      description: 'API to search for entries of type CZO Display File Format',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointGcnet: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_gcnet',
      tags: ['type/type_point_gcnet'],
      summary: "Search API for 'GC-Net Point Data' entry type",
      description: 'API to search for entries of type GC-Net Point Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointGeomagIaga2002: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_geomag_iaga2002',
      tags: ['type/type_point_geomag_iaga2002'],
      summary: "Search API for 'IAGA 2002 Geomagnetism Data' entry type",
      description: 'API to search for entries of type IAGA 2002 Geomagnetism Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_geomag_iaga2002.iaga_code': z.string().exactOptional(),
        'search.type_point_geomag_iaga2002.station_name': z.string().exactOptional(),
        'search.type_point_geomag_iaga2002.source_of_data': z.string().exactOptional(),
        'search.type_point_geomag_iaga2002.digital_sampling': z.string().exactOptional(),
        'search.type_point_geomag_iaga2002.data_interval': z.string().exactOptional(),
        'search.type_point_geomag_iaga2002.data_type': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointHydroWaterml: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_hydro_waterml',
      tags: ['type/type_point_hydro_waterml'],
      summary: "Search API for 'WaterML' entry type",
      description: 'API to search for entries of type WaterML',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_hydro_waterml.site_code': z.string().exactOptional(),
        'search.type_point_hydro_waterml.site_name': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointIcebridgeAtmIcessn: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_icebridge_atm_icessn',
      tags: ['type/type_point_icebridge_atm_icessn'],
      summary: "Search API for 'ATM Ice SSN Data' entry type",
      description: 'API to search for entries of type ATM Ice SSN Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointIcebridgeAtmQfit: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_icebridge_atm_qfit',
      tags: ['type/type_point_icebridge_atm_qfit'],
      summary: "Search API for 'ATM QFIT Data' entry type",
      description: 'API to search for entries of type ATM QFIT Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr2: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_icebridge_mccords_irmcr2',
      tags: ['type/type_point_icebridge_mccords_irmcr2'],
      summary: "Search API for 'McCords Irmcr2 Data' entry type",
      description: 'API to search for entries of type McCords Irmcr2 Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointIcebridgeMccordsIrmcr3: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_icebridge_mccords_irmcr3',
      tags: ['type/type_point_icebridge_mccords_irmcr3'],
      summary: "Search API for 'McCords Irmcr3 Data' entry type",
      description: 'API to search for entries of type McCords Irmcr3 Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointIcebridgeParis: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_icebridge_paris',
      tags: ['type/type_point_icebridge_paris'],
      summary: "Search API for 'Paris Data' entry type",
      description: 'API to search for entries of type Paris Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointIdv: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_idv',
      tags: ['type/type_point_idv'],
      summary: "Search API for 'IDV Point File' entry type",
      description: 'API to search for entries of type IDV Point File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointInline: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_inline',
      tags: ['type/type_point_inline'],
      summary: "Search API for 'Inline Point File' entry type",
      description: 'API to search for entries of type Inline Point File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointNcdcClimate: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_ncdc_climate',
      tags: ['type/type_point_ncdc_climate'],
      summary: "Search API for 'NC  DC Climate Data' entry type",
      description: 'API to search for entries of type NC  DC Climate Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointNetcdf: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_netcdf',
      tags: ['type/type_point_netcdf'],
      summary: "Search API for 'NetCDF Point File' entry type",
      description: 'API to search for entries of type NetCDF Point File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointNoaaCarbon: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_noaa_carbon',
      tags: ['type/type_point_noaa_carbon'],
      summary: "Search API for 'NOAA Carbon Measurements' entry type",
      description: 'API to search for entries of type NOAA Carbon Measurements',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_noaa_carbon.site_id': z.string().exactOptional(),
        'search.type_point_noaa_carbon.parameter': z.string().exactOptional(),
        'search.type_point_noaa_carbon.project': z.string().exactOptional(),
        'search.type_point_noaa_carbon.lab_id_number': z.string().exactOptional(),
        'search.type_point_noaa_carbon.measurement_group': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointNoaaFlaskEvent: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_noaa_flask_event',
      tags: ['type/type_point_noaa_flask_event'],
      summary: "Search API for 'NOAA Flask Event Measurements' entry type",
      description: 'API to search for entries of type NOAA Flask Event Measurements',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_noaa_flask_event.site_id': z.string().exactOptional(),
        'search.type_point_noaa_flask_event.parameter': z.string().exactOptional(),
        'search.type_point_noaa_flask_event.project': z.string().exactOptional(),
        'search.type_point_noaa_flask_event.lab_id_number': z.string().exactOptional(),
        'search.type_point_noaa_flask_event.measurement_group': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointNoaaFlaskMonth: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_noaa_flask_month',
      tags: ['type/type_point_noaa_flask_month'],
      summary: "Search API for 'NOAA Flask Month Measurements' entry type",
      description: 'API to search for entries of type NOAA Flask Month Measurements',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_noaa_flask_month.site_id': z.string().exactOptional(),
        'search.type_point_noaa_flask_month.parameter': z.string().exactOptional(),
        'search.type_point_noaa_flask_month.project': z.string().exactOptional(),
        'search.type_point_noaa_flask_month.lab_id_number': z.string().exactOptional(),
        'search.type_point_noaa_flask_month.measurement_group': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointNoaaMadis: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_noaa_madis',
      tags: ['type/type_point_noaa_madis'],
      summary: "Search API for 'NOAA MADIS Point Data' entry type",
      description: 'API to search for entries of type NOAA MADIS Point Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointNoaaTower: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_noaa_tower',
      tags: ['type/type_point_noaa_tower'],
      summary: "Search API for 'NOAA Tower Network' entry type",
      description: 'API to search for entries of type NOAA Tower Network',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_noaa_tower.site_id': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointOceanCnv: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_ocean_cnv',
      tags: ['type/type_point_ocean_cnv'],
      summary: "Search API for 'SeaBird CNV Data' entry type",
      description: 'API to search for entries of type SeaBird CNV Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointOceanCsvSadoTTS: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_ocean_csv_sado_TTS',
      tags: ['type/type_point_ocean_csv_sado_TTS'],
      summary: "Search API for 'SADO TTS Data' entry type",
      description: 'API to search for entries of type SADO TTS Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointOceanCsvSadoMeteo: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_ocean_csv_sado_meteo',
      tags: ['type/type_point_ocean_csv_sado_meteo'],
      summary: "Search API for 'SADO Meteo Data' entry type",
      description: 'API to search for entries of type SADO Meteo Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointOceanCsvSadoPosition: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_ocean_csv_sado_position',
      tags: ['type/type_point_ocean_csv_sado_position'],
      summary: "Search API for 'SADO Position Data' entry type",
      description: 'API to search for entries of type SADO Position Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointOceanNetcdfGlider: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_ocean_netcdf_glider',
      tags: ['type/type_point_ocean_netcdf_glider'],
      summary: "Search API for 'NetCDF Glider Data' entry type",
      description: 'API to search for entries of type NetCDF Glider Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_ocean_netcdf_track.platform': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointOceanNetcdfTrack: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_ocean_netcdf_track',
      tags: ['type/type_point_ocean_netcdf_track'],
      summary: "Search API for 'NetCDF Track Data' entry type",
      description: 'API to search for entries of type NetCDF Track Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_ocean_netcdf_track.platform': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointOceanOoiDmgx: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_ocean_ooi_dmgx',
      tags: ['type/type_point_ocean_ooi_dmgx'],
      summary: "Search API for 'OOI Data' entry type",
      description: 'API to search for entries of type OOI Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointOpenaq: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_openaq',
      tags: ['type/type_point_openaq'],
      summary: "Search API for 'Open AQ Air Quality' entry type",
      description: 'API to search for entries of type Open AQ Air Quality',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_openaq.location': z.string().exactOptional(),
        'search.type_point_openaq.country': z.string().exactOptional(),
        'search.type_point_openaq.city': z.string().exactOptional(),
        'search.type_point_openaq.hours_offset': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointPboPositionTimeSeries: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_pbo_position_time_series',
      tags: ['type/type_point_pbo_position_time_series'],
      summary: "Search API for 'PBO Position Time Series' entry type",
      description: 'API to search for entries of type PBO Position Time Series',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_pbo_position_time_series.four_char_id': z.string().exactOptional(),
        'search.type_point_pbo_position_time_series.station_name': z.string().exactOptional(),
        'search.type_point_pbo_position_time_series.reference_frame': z.string().exactOptional(),
        'search.type_point_pbo_position_time_series.format_version': z.string().exactOptional(),
        'search.type_point_pbo_position_time_series.processing_center': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointSimpleRecords: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_simple_records',
      tags: ['type/type_point_simple_records'],
      summary: "Search API for 'Simple Records' entry type",
      description: 'API to search for entries of type Simple Records',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointSnotel: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_snotel',
      tags: ['type/type_point_snotel'],
      summary: "Search API for 'SNOTEL Snow Data' entry type",
      description: 'API to search for entries of type SNOTEL Snow Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_snotel.site_id': z.string().exactOptional(),
        'search.type_point_snotel.site_number': z.string().exactOptional(),
        'search.type_point_snotel.state': z.string().exactOptional(),
        'search.type_point_snotel.network': z.string().exactOptional(),
        'search.type_point_snotel.huc_name': z.string().exactOptional(),
        'search.type_point_snotel.huc_id': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointText: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_text',
      tags: ['type/type_point_text'],
      summary: "Search API for 'Record Text File' entry type",
      description: 'API to search for entries of type Record Text File',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePointWsbbGgp: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_point_wsbb_ggp',
      tags: ['type/type_point_wsbb_ggp'],
      summary: "Search API for 'Global Geodynamics GGP Format' entry type",
      description: 'API to search for entries of type Global Geodynamics GGP Format',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_point_wsbb_ggp.station': z.string().exactOptional(),
        'search.type_point_wsbb_ggp.instrument': z.string().exactOptional(),
        'search.type_point_wsbb_ggp.author': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypePsdMonthlyClimateIndex: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_psd_monthly_climate_index',
      tags: ['type/type_psd_monthly_climate_index'],
      summary: "Search API for 'NOAA-ESRL-PSD Monthly Climate Index' entry type",
      description: 'API to search for entries of type NOAA-ESRL-PSD Monthly Climate Index',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.type_psd_monthly_climate_index.units': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeQuandlSeries: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_quandl_series',
      tags: ['type/type_quandl_series'],
      summary: "Search API for 'QUANDL Series' entry type",
      description: 'API to search for entries of type QUANDL Series',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeServiceGroup: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_service_group',
      tags: ['type/type_service_group'],
      summary: "Search API for 'Service Group' entry type",
      description: 'API to search for entries of type Service Group',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeServiceLink: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_service_link',
      tags: ['type/type_service_link'],
      summary: "Search API for 'Service Link' entry type",
      description: 'API to search for entries of type Service Link',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeSocrataSeries: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_socrata_series',
      tags: ['type/type_socrata_series'],
      summary: "Search API for 'SOCRATA Series' entry type",
      description: 'API to search for entries of type SOCRATA Series',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeSoundingCod: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_sounding_cod',
      tags: ['type/type_sounding_cod'],
      summary: "Search API for 'COD Sounding' entry type",
      description: 'API to search for entries of type COD Sounding',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeSoundingFrd: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_sounding_frd',
      tags: ['type/type_sounding_frd'],
      summary: "Search API for 'FRD Sounding' entry type",
      description: 'API to search for entries of type FRD Sounding',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeSoundingGsd: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_sounding_gsd',
      tags: ['type/type_sounding_gsd'],
      summary: "Search API for 'GSD Sounding' entry type",
      description: 'API to search for entries of type GSD Sounding',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeSoundingWyoming: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_sounding_wyoming',
      tags: ['type/type_sounding_wyoming'],
      summary: "Search API for 'UW Sounding' entry type",
      description: 'API to search for entries of type UW Sounding',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeTmy: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_tmy',
      tags: ['type/type_tmy'],
      summary: "Search API for 'NREL TMY Data' entry type",
      description: 'API to search for entries of type NREL TMY Data',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeTweet: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_tweet',
      tags: ['type/type_tweet'],
      summary: "Search API for 'Tweet' entry type",
      description: 'API to search for entries of type Tweet',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeUsgsGauge: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_usgs_gauge',
      tags: ['type/type_usgs_gauge'],
      summary: "Search API for 'USGS Stream Gauge' entry type",
      description: 'API to search for entries of type USGS Stream Gauge',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeVirtual: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_virtual',
      tags: ['type/type_virtual'],
      summary: "Search API for 'Virtual Group' entry type",
      description: 'API to search for entries of type Virtual Group',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeWmsCapabilities: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_wms_capabilities',
      tags: ['type/type_wms_capabilities'],
      summary: "Search API for 'WMS Capabilities' entry type",
      description: 'API to search for entries of type WMS Capabilities',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeTypeWmsLayer: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/type_wms_layer',
      tags: ['type/type_wms_layer'],
      summary: "Search API for 'WMS Layer' entry type",
      description: 'API to search for entries of type WMS Layer',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeUfoSightings: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/ufo_sightings',
      tags: ['type/ufo_sightings'],
      summary: "Search API for 'Ufo Sightings' entry type",
      description: 'API to search for entries of type Ufo Sightings',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_ufo_sightings.datetime': z.string().exactOptional(),
        'search.db_ufo_sightings.city': z.string().exactOptional(),
        'search.db_ufo_sightings.state': z.string().exactOptional(),
        'search.db_ufo_sightings.country': z.string().exactOptional(),
        'search.db_ufo_sightings.shape': z.string().exactOptional(),
        'search.db_ufo_sightings.duration_seconds': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_ufo_sightings.duration_hours_min': z.string().exactOptional(),
        'search.db_ufo_sightings.comments': z.string().exactOptional(),
        'search.db_ufo_sightings.date_posted': z.string().exactOptional(),
        'search.db_ufo_sightings.latitude': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'search.db_ufo_sightings.longitude': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeUsPlaces: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/us_places',
      tags: ['type/us_places'],
      summary: "Search API for 'US Places' entry type",
      description: 'API to search for entries of type US Places',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_us_places.feature_name': z.string().exactOptional(),
        'search.db_us_places.feature_class': z.string().exactOptional(),
        'search.db_us_places.state_alpha': z.string().exactOptional(),
        'search.db_us_places.county_name': z.string().exactOptional(),
        'search.db_us_places.location': z.string().exactOptional(),
        'search.db_us_places.elev_in_ft': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeVoteYesno: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/vote_yesno',
      tags: ['type/vote_yesno'],
      summary: "Search API for 'Simple Yes-No Vote' entry type",
      description: 'API to search for entries of type Simple Yes-No Vote',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.db_vote_yesno.vote': z.string().exactOptional(),
      }),
    ),
  getRepositorySearchTypeWeblog: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/weblog',
      tags: ['type/weblog'],
      summary: "Search API for 'Weblog' entry type",
      description: 'API to search for entries of type Weblog',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getRepositorySearchTypeWikipage: oc
    .route({
      method: 'GET',
      path: '/repository/search/type/wikipage',
      tags: ['type/wikipage'],
      summary: "Search API for 'Wiki Page' entry type",
      description: 'API to search for entries of type Wiki Page',
      successDescription: 'No response was specified',
    })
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
        maxlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        minlatitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        maxlongitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'search.wikipage.wikitext': z.string().exactOptional(),
        'search.wikipage.category': z.string().exactOptional(),
      }),
    ),
}
