import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AssociationResultsSchema,
  AssociationSchema,
  AutocompleteResultsSchema,
  BioObjectSchema,
  CompareInputSchema,
  D2PAssociationResultsSchema,
  EntityAnnotationResultSchema,
  GraphSchema,
  LayResultsSchema,
  MmeSchema,
  NamedObjectSchema,
  PageOfVariantSetsSchema,
  SearchResultSchema,
  SequenceFeatureSchema,
  SimResultSchema,
  SufficiencyOutputSchema,
  SufficiencyPostInputSchema,
  VariantSetSchema,
} from './components'

export const contract = {
  getAssociationBetweenSubjectObject: oc
    .route({
      method: 'GET',
      path: '/association/between/{subject}/{object}',
      tags: ['association'],
      summary: 'Returns associations connecting two entities',
      description:
        'Given two entities (e.g. a particular gene and a particular disease), if these two entities\nare connected (directly or indirectly), then return the association objects describing\nthe connection.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        object: z.string(),
        subject: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(AssociationResultsSchema)),
  getAssociationFindSubjectCategory: oc
    .route({
      method: 'GET',
      path: '/association/find/{subject_category}',
      tags: ['association'],
      summary: 'Returns list of matching associations for a given subject category',
      successDescription: 'Success',
    })
    .input(
      z.object({
        subject_category: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        subject_taxon: z.string().exactOptional(),
        object_taxon: z.string().exactOptional(),
        relation: z.string().exactOptional(),
      }),
    )
    .output(z.array(AssociationResultsSchema)),
  getAssociationFindSubjectCategoryObjectCategory: oc
    .route({
      method: 'GET',
      path: '/association/find/{subject_category}/{object_category}',
      tags: ['association'],
      summary: 'Returns list of matching associations between a given subject and object category',
      successDescription: 'Success',
    })
    .input(
      z.object({
        object_category: z.string(),
        subject_category: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        subject: z.string().exactOptional(),
        object: z.string().exactOptional(),
        subject_taxon: z.string().exactOptional(),
        object_taxon: z.string().exactOptional(),
        relation: z.string().exactOptional(),
      }),
    )
    .output(z.array(AssociationResultsSchema)),
  getAssociationFromSubject: oc
    .route({
      method: 'GET',
      path: '/association/from/{subject}',
      tags: ['association'],
      summary: 'Returns list of matching associations starting from a given subject (source)',
      successDescription: 'Success',
    })
    .input(
      z.object({
        subject: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        object_taxon: z.string().exactOptional(),
        relation: z.string().exactOptional(),
      }),
    )
    .output(z.array(AssociationResultsSchema)),
  getAssociationToObject: oc
    .route({
      method: 'GET',
      path: '/association/to/{object}',
      tags: ['association'],
      summary: 'Returns list of matching associations pointing to a given object (target)',
      successDescription: 'Success',
    })
    .input(
      z.object({
        object: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(AssociationResultsSchema)),
  getAssociationTypeAssociationType: oc
    .route({
      method: 'GET',
      path: '/association/type/{association_type}',
      tags: ['association'],
      summary: 'Returns list of matching associations of a given type',
      successDescription: 'Success',
    })
    .input(
      z.object({
        association_type: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        subject: z.string().exactOptional(),
        object: z.string().exactOptional(),
      }),
    )
    .output(z.array(AssociationResultsSchema)),
  getAssociationId: oc
    .route({
      method: 'GET',
      path: '/association/{id}',
      tags: ['association'],
      summary: 'Returns the association with a given identifier',
      description:
        'An association connects, at a minimum, two things, designated subject and object,\nvia some relationship. Associations also include evidence, provenance etc.',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
    .output(z.array(AssociationResultsSchema)),
  getBioentityAnatomyIdGenes: oc
    .route({
      method: 'GET',
      path: '/bioentity/anatomy/{id}/genes',
      tags: ['bioentity'],
      summary: 'Returns genes associated with a given anatomy',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityAnatomyIdGenesTaxid: oc
    .route({
      method: 'GET',
      path: '/bioentity/anatomy/{id}/genes/{taxid}',
      tags: ['bioentity'],
      summary: 'Returns gene IDs for all genes associated with a given anatomy, filtered by taxon',
      description: 'For example, + NCBITaxon:10090 (mouse)',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        taxid: z.string(),
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
  getBioentityCaseIdDiseases: oc
    .route({
      method: 'GET',
      path: '/bioentity/case/{id}/diseases',
      tags: ['bioentity'],
      summary: 'Returns diseases associated with a case',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityCaseIdGenotypes: oc
    .route({
      method: 'GET',
      path: '/bioentity/case/{id}/genotypes',
      tags: ['bioentity'],
      summary: 'Returns genotypes associated with a case',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityCaseIdModels: oc
    .route({
      method: 'GET',
      path: '/bioentity/case/{id}/models',
      tags: ['bioentity'],
      summary: 'Returns models associated with a case',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityCaseIdPhenotypes: oc
    .route({
      method: 'GET',
      path: '/bioentity/case/{id}/phenotypes',
      tags: ['bioentity'],
      summary: 'Returns phenotypes associated with a case',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityCaseIdVariants: oc
    .route({
      method: 'GET',
      path: '/bioentity/case/{id}/variants',
      tags: ['bioentity'],
      summary: 'Returns variants associated with a case',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityDiseaseIdCases: oc
    .route({
      method: 'GET',
      path: '/bioentity/disease/{id}/cases',
      tags: ['bioentity'],
      summary: 'Returns cases associated with a disease',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityDiseaseIdGenes: oc
    .route({
      method: 'GET',
      path: '/bioentity/disease/{id}/genes',
      tags: ['bioentity'],
      summary: 'Returns genes associated with a disease',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
        association_type: z.enum(['causal', 'non_causal', 'both']).default('both').exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityDiseaseIdGenotypes: oc
    .route({
      method: 'GET',
      path: '/bioentity/disease/{id}/genotypes',
      tags: ['bioentity'],
      summary: 'Returns genotypes associated with a disease',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityDiseaseIdModels: oc
    .route({
      method: 'GET',
      path: '/bioentity/disease/{id}/models',
      tags: ['bioentity'],
      summary: 'Returns associations to models of the disease',
      description:
        'In the association object returned, the subject will be the disease, and the object will be the model.\nThe model may be a gene or genetic element.\n\nIf the query disease is a general class, the association subject may be to a specific disease.\n\nIn some cases the association will be *direct*, for example if a paper asserts a genotype is a model of a disease.\n\nIn other cases, the association will be *indirect*, for\nexample, chaining over orthology. In these cases the chain\nwill be reflected in the *evidence graph*\n\n* TODO: provide hook into owlsim for dynamic computation of models by similarity',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityDiseaseIdModelsTaxon: oc
    .route({
      method: 'GET',
      path: '/bioentity/disease/{id}/models/{taxon}',
      tags: ['bioentity'],
      summary: 'Returns associations to models of the disease constrained by taxon',
      description: 'See /disease/<id>/models route for full details',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        taxon: z.string(),
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityDiseaseIdPathways: oc
    .route({
      method: 'GET',
      path: '/bioentity/disease/{id}/pathways',
      tags: ['bioentity'],
      summary: 'Returns pathways associated with a disease',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityDiseaseIdPhenotypes: oc
    .route({
      method: 'GET',
      path: '/bioentity/disease/{id}/phenotypes',
      tags: ['bioentity'],
      summary: 'Returns phenotypes associated with disease',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(D2PAssociationResultsSchema),
  getBioentityDiseaseIdPublications: oc
    .route({
      method: 'GET',
      path: '/bioentity/disease/{id}/publications',
      tags: ['bioentity'],
      summary: 'Returns publications associated with a disease',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityDiseaseIdTreatment: oc
    .route({
      method: 'GET',
      path: '/bioentity/disease/{id}/treatment',
      tags: ['bioentity'],
      summary: 'Returns substances associated with a disease',
      description: 'e.g. drugs or small molecules used to treat',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
  getBioentityDiseaseIdVariants: oc
    .route({
      method: 'GET',
      path: '/bioentity/disease/{id}/variants',
      tags: ['bioentity'],
      summary: 'Returns variants associated with a disease',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityFunctionId: oc
    .route({
      method: 'GET',
      path: '/bioentity/function/{id}',
      tags: ['bioentity'],
      summary: 'Returns annotations associated to a function term',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        evidence: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
  getBioentityFunctionIdGenes: oc
    .route({
      method: 'GET',
      path: '/bioentity/function/{id}/genes',
      tags: ['bioentity'],
      summary: 'Returns genes associated to a GO term',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
        relationship_type: z
          .enum(['involved_in', 'involved_in_regulation_of', 'acts_upstream_of_or_within'])
          .default('involved_in')
          .exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityFunctionIdPublications: oc
    .route({
      method: 'GET',
      path: '/bioentity/function/{id}/publications',
      tags: ['bioentity'],
      summary: 'Returns publications associated to a GO term',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        evidence: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
  getBioentityFunctionIdTaxons: oc
    .route({
      method: 'GET',
      path: '/bioentity/function/{id}/taxons',
      tags: ['bioentity'],
      summary: 'Returns taxons associated to a GO term',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        evidence: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
  getBioentityGeneIdAnatomy: oc
    .route({
      method: 'GET',
      path: '/bioentity/gene/{id}/anatomy',
      tags: ['bioentity'],
      summary: 'Returns anatomical entities associated with a gene',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGeneIdCases: oc
    .route({
      method: 'GET',
      path: '/bioentity/gene/{id}/cases',
      tags: ['bioentity'],
      summary: 'Returns cases associated with a gene',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGeneIdDiseases: oc
    .route({
      method: 'GET',
      path: '/bioentity/gene/{id}/diseases',
      tags: ['bioentity'],
      summary: 'Returns diseases associated with gene',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
        association_type: z.enum(['causal', 'non_causal', 'both']).default('both').exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGeneIdExpressionAnatomy: oc
    .route({
      method: 'GET',
      path: '/bioentity/gene/{id}/expression/anatomy',
      tags: ['bioentity'],
      summary: 'Returns expression events for a gene',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGeneIdFunction: oc
    .route({
      method: 'GET',
      path: '/bioentity/gene/{id}/function',
      tags: ['bioentity'],
      summary: 'Returns function associations for a gene',
      description:
        'IMPLEMENTATION DETAILS\n----------------------\n\nNote: currently this is implemented as a query to the GO/AmiGO solr instance.\nThis directly supports IDs such as:\n\n - ZFIN e.g. ZFIN:ZDB-GENE-050417-357\n\nNote that the AmiGO GOlr natively stores MGI annotations to MGI:MGI:nn. However,\nthe standard for biolink is MGI:nnnn, so you should use this (will be transparently\nmapped to legacy ID)\n\nAdditionally, for some species such as Human, GO has the annotation attached to the UniProt ID.\nAgain, this should be transparently handled; e.g. you can use NCBIGene:6469, and this will be\nmapped behind the scenes for querying.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGeneIdGenotypes: oc
    .route({
      method: 'GET',
      path: '/bioentity/gene/{id}/genotypes',
      tags: ['bioentity'],
      summary: 'Returns genotypes associated with a gene',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGeneIdHomologs: oc
    .route({
      method: 'GET',
      path: '/bioentity/gene/{id}/homologs',
      tags: ['bioentity'],
      summary: 'Returns homologs for a gene',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        homology_type: z.enum(['P', 'O', 'LDO']).exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGeneIdInteractions: oc
    .route({
      method: 'GET',
      path: '/bioentity/gene/{id}/interactions',
      tags: ['bioentity'],
      summary: 'Returns interactions for a gene',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGeneIdModels: oc
    .route({
      method: 'GET',
      path: '/bioentity/gene/{id}/models',
      tags: ['bioentity'],
      summary: 'Returns models associated with a gene',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGeneIdOrthologDiseases: oc
    .route({
      method: 'GET',
      path: '/bioentity/gene/{id}/ortholog/diseases',
      tags: ['bioentity'],
      summary: 'Return diseases associated with orthologs of a gene',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGeneIdOrthologPhenotypes: oc
    .route({
      method: 'GET',
      path: '/bioentity/gene/{id}/ortholog/phenotypes',
      tags: ['bioentity'],
      summary: 'Return phenotypes associated with orthologs for a gene',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGeneIdPathways: oc
    .route({
      method: 'GET',
      path: '/bioentity/gene/{id}/pathways',
      tags: ['bioentity'],
      summary: 'Returns pathways associated with gene',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGeneIdPhenotypes: oc
    .route({
      method: 'GET',
      path: '/bioentity/gene/{id}/phenotypes',
      tags: ['bioentity'],
      summary: 'Returns phenotypes associated with gene',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGeneIdPublications: oc
    .route({
      method: 'GET',
      path: '/bioentity/gene/{id}/publications',
      tags: ['bioentity'],
      summary: 'Returns publications associated with a gene',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGeneIdVariants: oc
    .route({
      method: 'GET',
      path: '/bioentity/gene/{id}/variants',
      tags: ['bioentity'],
      summary: 'Returns variants associated with a gene',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGenotypeIdCases: oc
    .route({
      method: 'GET',
      path: '/bioentity/genotype/{id}/cases',
      tags: ['bioentity'],
      summary: 'Returns cases associated with a genotype',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGenotypeIdDiseases: oc
    .route({
      method: 'GET',
      path: '/bioentity/genotype/{id}/diseases',
      tags: ['bioentity'],
      summary: 'Returns diseases associated with a genotype',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGenotypeIdGenes: oc
    .route({
      method: 'GET',
      path: '/bioentity/genotype/{id}/genes',
      tags: ['bioentity'],
      summary: 'Returns genes associated with a genotype',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGenotypeIdGenotypes: oc
    .route({
      method: 'GET',
      path: '/bioentity/genotype/{id}/genotypes',
      tags: ['bioentity'],
      summary: 'Returns genotypes-genotype associations',
      description: 'Genotypes may be related to one another according to the GENO model',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGenotypeIdModels: oc
    .route({
      method: 'GET',
      path: '/bioentity/genotype/{id}/models',
      tags: ['bioentity'],
      summary: 'Returns models associated with a genotype',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGenotypeIdPhenotypes: oc
    .route({
      method: 'GET',
      path: '/bioentity/genotype/{id}/phenotypes',
      tags: ['bioentity'],
      summary: 'Returns phenotypes associated with a genotype',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGenotypeIdPublications: oc
    .route({
      method: 'GET',
      path: '/bioentity/genotype/{id}/publications',
      tags: ['bioentity'],
      summary: 'Returns publications associated with a genotype',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGenotypeIdVariants: oc
    .route({
      method: 'GET',
      path: '/bioentity/genotype/{id}/variants',
      tags: ['bioentity'],
      summary: 'Returns genotypes-variant associations',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityGotermIdGenes: oc
    .route({
      method: 'GET',
      path: '/bioentity/goterm/{id}/genes',
      tags: ['bioentity'],
      summary: 'Returns associations to GO terms for a gene',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        relationship_type: z
          .enum(['involved_in', 'involved_in_regulation_of', 'acts_upstream_of_or_within'])
          .default('involved_in')
          .exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityModelIdCases: oc
    .route({
      method: 'GET',
      path: '/bioentity/model/{id}/cases',
      tags: ['bioentity'],
      summary: 'Returns cases associated with a model',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityModelIdDiseases: oc
    .route({
      method: 'GET',
      path: '/bioentity/model/{id}/diseases',
      tags: ['bioentity'],
      summary: 'Returns diseases associated with a model',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityModelIdGenes: oc
    .route({
      method: 'GET',
      path: '/bioentity/model/{id}/genes',
      tags: ['bioentity'],
      summary: 'Returns genes associated with a model',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityModelIdGenotypes: oc
    .route({
      method: 'GET',
      path: '/bioentity/model/{id}/genotypes',
      tags: ['bioentity'],
      summary: 'Returns genotypes associated with a model',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityModelIdPhenotypes: oc
    .route({
      method: 'GET',
      path: '/bioentity/model/{id}/phenotypes',
      tags: ['bioentity'],
      summary: 'Returns phenotypes associated with a model',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityModelIdPublications: oc
    .route({
      method: 'GET',
      path: '/bioentity/model/{id}/publications',
      tags: ['bioentity'],
      summary: 'Returns publications associated with a model',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityModelIdVariants: oc
    .route({
      method: 'GET',
      path: '/bioentity/model/{id}/variants',
      tags: ['bioentity'],
      summary: 'Returns variants associated with a model',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityPathwayIdDiseases: oc
    .route({
      method: 'GET',
      path: '/bioentity/pathway/{id}/diseases',
      tags: ['bioentity'],
      summary: 'Returns diseases associated with a pathway',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityPathwayIdGenes: oc
    .route({
      method: 'GET',
      path: '/bioentity/pathway/{id}/genes',
      tags: ['bioentity'],
      summary: 'Returns genes associated with a pathway',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityPathwayIdPhenotypes: oc
    .route({
      method: 'GET',
      path: '/bioentity/pathway/{id}/phenotypes',
      tags: ['bioentity'],
      summary: 'Returns phenotypes associated with a pathway',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityPhenotypeIdAnatomy: oc
    .route({
      method: 'GET',
      path: '/bioentity/phenotype/{id}/anatomy',
      tags: ['bioentity'],
      summary: 'Returns anatomical entities associated with a phenotype',
      description: 'Example IDs:\n\n * MP:0008521 abnormal Bowman membrane',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(NamedObjectSchema)),
  getBioentityPhenotypeIdCases: oc
    .route({
      method: 'GET',
      path: '/bioentity/phenotype/{id}/cases',
      tags: ['bioentity'],
      summary: 'Returns cases associated with a phenotype',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityPhenotypeIdDiseases: oc
    .route({
      method: 'GET',
      path: '/bioentity/phenotype/{id}/diseases',
      tags: ['bioentity'],
      summary: 'Returns diseases associated with a phenotype',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(D2PAssociationResultsSchema),
  getBioentityPhenotypeIdGeneTaxidIds: oc
    .route({
      method: 'GET',
      path: '/bioentity/phenotype/{id}/gene/{taxid}/ids',
      tags: ['bioentity'],
      summary:
        'Returns gene IDs for all genes associated with a given phenotype, filtered by taxon',
      description: 'For example, MP:0001569 + NCBITaxon:10090 (mouse)',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        taxid: z.string(),
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
  getBioentityPhenotypeIdGenes: oc
    .route({
      method: 'GET',
      path: '/bioentity/phenotype/{id}/genes',
      tags: ['bioentity'],
      summary: 'Returns genes associated with a phenotype',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityPhenotypeIdGenotypes: oc
    .route({
      method: 'GET',
      path: '/bioentity/phenotype/{id}/genotypes',
      tags: ['bioentity'],
      summary: 'Returns genotypes associated with a phenotype',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityPhenotypeIdPathways: oc
    .route({
      method: 'GET',
      path: '/bioentity/phenotype/{id}/pathways',
      tags: ['bioentity'],
      summary: 'Returns pathways associated with a phenotype',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityPhenotypeIdPublications: oc
    .route({
      method: 'GET',
      path: '/bioentity/phenotype/{id}/publications',
      tags: ['bioentity'],
      summary: 'Returns publications associated with a phenotype',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityPhenotypeIdVariants: oc
    .route({
      method: 'GET',
      path: '/bioentity/phenotype/{id}/variants',
      tags: ['bioentity'],
      summary: 'Returns variants associated with a phenotype',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityPublicationIdDiseases: oc
    .route({
      method: 'GET',
      path: '/bioentity/publication/{id}/diseases',
      tags: ['bioentity'],
      summary: 'Returns diseases associated with a publication',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityPublicationIdGenes: oc
    .route({
      method: 'GET',
      path: '/bioentity/publication/{id}/genes',
      tags: ['bioentity'],
      summary: 'Returns genes associated with a publication',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityPublicationIdGenotypes: oc
    .route({
      method: 'GET',
      path: '/bioentity/publication/{id}/genotypes',
      tags: ['bioentity'],
      summary: 'Returns genotypes associated with a publication',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityPublicationIdModels: oc
    .route({
      method: 'GET',
      path: '/bioentity/publication/{id}/models',
      tags: ['bioentity'],
      summary: 'Returns models associated with a publication',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityPublicationIdPhenotypes: oc
    .route({
      method: 'GET',
      path: '/bioentity/publication/{id}/phenotypes',
      tags: ['bioentity'],
      summary: 'Returns phenotypes associated with a publication',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityPublicationIdVariants: oc
    .route({
      method: 'GET',
      path: '/bioentity/publication/{id}/variants',
      tags: ['bioentity'],
      summary: 'Returns variants associated with a publication',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentitySubstanceIdParticipantIn: oc
    .route({
      method: 'GET',
      path: '/bioentity/substance/{id}/participant_in',
      tags: ['bioentity'],
      summary: 'Returns associations between an activity and process and the specified substance',
      description:
        'Examples relationships:\n\n * substance is a metabolite of a process\n * substance is synthesized by a process\n * substance is modified by an activity\n * substance elicits a response program/pathway\n * substance is transported by activity or pathway\n\nFor example, CHEBI:40036 (amitrole)',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(AssociationSchema)),
  getBioentitySubstanceIdRoles: oc
    .route({
      method: 'GET',
      path: '/bioentity/substance/{id}/roles',
      tags: ['bioentity'],
      summary: 'Returns associations between given drug and roles',
      description:
        'Roles may be human-oriented (e.g. pesticide) or molecular (e.g. enzyme inhibitor)',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(AssociationSchema)),
  getBioentitySubstanceIdTreats: oc
    .route({
      method: 'GET',
      path: '/bioentity/substance/{id}/treats',
      tags: ['bioentity'],
      summary: 'Returns substances associated with a disease',
      description: 'e.g. drugs or small molecules used to treat',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    ),
  getBioentityVariantIdCases: oc
    .route({
      method: 'GET',
      path: '/bioentity/variant/{id}/cases',
      tags: ['bioentity'],
      summary: 'Returns cases associated with a variant',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityVariantIdDiseases: oc
    .route({
      method: 'GET',
      path: '/bioentity/variant/{id}/diseases',
      tags: ['bioentity'],
      summary: 'Returns diseases associated with a variant',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityVariantIdGenes: oc
    .route({
      method: 'GET',
      path: '/bioentity/variant/{id}/genes',
      tags: ['bioentity'],
      summary: 'Returns genes associated with a variant',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityVariantIdGenotypes: oc
    .route({
      method: 'GET',
      path: '/bioentity/variant/{id}/genotypes',
      tags: ['bioentity'],
      summary: 'Returns genotypes associated with a variant',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityVariantIdModels: oc
    .route({
      method: 'GET',
      path: '/bioentity/variant/{id}/models',
      tags: ['bioentity'],
      summary: 'Returns models associated with a variant',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityVariantIdPhenotypes: oc
    .route({
      method: 'GET',
      path: '/bioentity/variant/{id}/phenotypes',
      tags: ['bioentity'],
      summary: 'Returns phenotypes associated with a variant',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityVariantIdPublications: oc
    .route({
      method: 'GET',
      path: '/bioentity/variant/{id}/publications',
      tags: ['bioentity'],
      summary: 'Returns publications associated with a variant',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityId: oc
    .route({
      method: 'GET',
      path: '/bioentity/{id}',
      tags: ['bioentity'],
      summary: 'Returns basic info on object of any type',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(BioObjectSchema),
  getBioentityIdAssociations: oc
    .route({
      method: 'GET',
      path: '/bioentity/{id}/associations',
      tags: ['bioentity'],
      summary: 'Returns associations for an entity regardless of the type',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        direct_taxon: z.stringbool().default(false).exactOptional(),
        relation: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(AssociationResultsSchema),
  getBioentityTypeId: oc
    .route({
      method: 'GET',
      path: '/bioentity/{type}/{id}',
      tags: ['bioentity'],
      summary: 'Return basic info on an object for a given type',
      successDescription: 'Success',
    })
    .input(
      z.object({
        type: z.enum([
          'gene',
          'variant',
          'genotype',
          'phenotype',
          'disease',
          'goterm',
          'pathway',
          'anatomy',
          'substance',
          'individual',
          'publication',
          'model',
          'case',
        ]),
        id: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        facet: z.stringbool().default(false).exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        fetch_objects: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        evidence: z.string().exactOptional(),
        direct: z.stringbool().default(false).exactOptional(),
        get_association_counts: z.stringbool().default(false).exactOptional(),
        distinct_counts: z.stringbool().default(false).exactOptional(),
      }),
    ),
  getBioentitysetAssociations: oc
    .route({
      method: 'GET',
      path: '/bioentityset/associations',
      tags: ['bioentityset'],
      summary: 'Returns compact associations for a given input set',
      successDescription: 'Success',
    })
    .input(
      z.object({
        subject: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        background: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        object_category: z.string().exactOptional(),
        object_slim: z.string().exactOptional(),
      }),
    )
    .output(z.array(AssociationResultsSchema)),
  getBioentitysetDescriptorCounts: oc
    .route({
      method: 'GET',
      path: '/bioentityset/descriptor/counts',
      tags: ['bioentityset'],
      summary: 'Summary statistics for objects associated',
      successDescription: 'Success',
    })
    .input(
      z.object({
        subject: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        background: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        object_category: z.string().exactOptional(),
        object_slim: z.string().exactOptional(),
      }),
    ),
  getBioentitysetGraph: oc
    .route({
      method: 'GET',
      path: '/bioentityset/graph',
      tags: ['bioentityset'],
      summary: 'TODO Graph object spanning all entities',
      successDescription: 'Success',
    })
    .input(
      z.object({
        subject: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        background: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        object_category: z.string().exactOptional(),
        object_slim: z.string().exactOptional(),
      }),
    ),
  getBioentitysetHomologs: oc
    .route({
      method: 'GET',
      path: '/bioentityset/homologs/',
      tags: ['bioentityset/homologs'],
      summary: 'Returns homology associations for a given input set of genes',
      successDescription: 'Success',
    })
    .input(
      z.object({
        subject: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AssociationResultsSchema)),
  getBioentitysetOverrepresentation: oc
    .route({
      method: 'GET',
      path: '/bioentityset/overrepresentation',
      tags: ['bioentityset'],
      summary: 'Summary statistics for objects associated',
      successDescription: 'Success',
    })
    .input(
      z.object({
        object_category: z.string().exactOptional(),
        subject: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        background: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        subject_category: z.string().default('gene').exactOptional(),
        max_p_value: z.string().default('0.05').exactOptional(),
        ontology: z.string().exactOptional(),
        taxon: z.string().exactOptional(),
      }),
    ),
  getBioentitysetSlimmerAnatomy: oc
    .route({
      method: 'GET',
      path: '/bioentityset/slimmer/anatomy',
      tags: ['bioentityset/slimmer'],
      summary: 'For a given gene(s), summarize its annotations over a defined set of slim',
      successDescription: 'Success',
    })
    .input(
      z.object({
        subject: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        slim: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getBioentitysetSlimmerFunction: oc
    .route({
      method: 'GET',
      path: '/bioentityset/slimmer/function',
      tags: ['bioentityset/slimmer'],
      summary: 'For a given gene(s), summarize its annotations over a defined set of slim',
      successDescription: 'Success',
    })
    .input(
      z.object({
        relationship_type: z
          .enum(['involved_in', 'acts_upstream_of_or_within'])
          .default('acts_upstream_of_or_within')
          .exactOptional(),
        subject: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        slim: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getBioentitysetSlimmerPhenotype: oc
    .route({
      method: 'GET',
      path: '/bioentityset/slimmer/phenotype',
      tags: ['bioentityset/slimmer'],
      summary: 'For a given gene(s), summarize its annotations over a defined set of slim',
      successDescription: 'Success',
    })
    .input(
      z.object({
        subject: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        slim: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getCamActivity: oc
    .route({
      method: 'GET',
      path: '/cam/activity',
      tags: ['cam'],
      summary: 'Returns list of models',
      successDescription: 'Success',
    })
    .input(
      z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
    ),
  getCamInstanceId: oc
    .route({
      method: 'GET',
      path: '/cam/instance/{id}',
      tags: ['cam'],
      summary: 'Returns list of matches',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        title: z.string().exactOptional(),
        contributor: z.string().exactOptional(),
      }),
    )
    .output(z.array(AssociationSchema)),
  getCamInstances: oc.route({
    method: 'GET',
    path: '/cam/instances',
    tags: ['cam'],
    summary: 'Returns list of all instances',
    successDescription: 'Success',
  }),
  getCamModel: oc.route({
    method: 'GET',
    path: '/cam/model',
    tags: ['cam'],
    summary: 'Returns list of ALL models',
    successDescription: 'Success',
  }),
  getCamModelContributors: oc.route({
    method: 'GET',
    path: '/cam/model/contributors',
    tags: ['cam'],
    summary: 'Returns list of all contributors across all models',
    successDescription: 'Success',
  }),
  getCamModelProperties: oc
    .route({
      method: 'GET',
      path: '/cam/model/properties',
      tags: ['cam'],
      summary: 'Returns list of all properties used across all models',
      successDescription: 'Success',
    })
    .input(
      z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
    ),
  getCamModelPropertyValues: oc
    .route({
      method: 'GET',
      path: '/cam/model/property_values',
      tags: ['cam'],
      summary: 'Returns list property-values for all models',
      successDescription: 'Success',
    })
    .input(
      z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
    ),
  getCamModelQuery: oc
    .route({
      method: 'GET',
      path: '/cam/model/query',
      tags: ['cam'],
      summary: 'Returns list of models matching query',
      successDescription: 'Success',
    })
    .input(
      z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
    ),
  getCamModelId: oc
    .route({
      method: 'GET',
      path: '/cam/model/{id}',
      tags: ['cam'],
      summary: 'Returns a complete model',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() })),
  getCamPhysicalInteraction: oc
    .route({
      method: 'GET',
      path: '/cam/physical_interaction',
      tags: ['cam'],
      summary: 'Returns list of models',
      successDescription: 'Success',
    })
    .input(
      z.object({ title: z.string().exactOptional(), contributor: z.string().exactOptional() }),
    ),
  getEvidenceGraphId: oc
    .route({
      method: 'GET',
      path: '/evidence/graph/{id}',
      tags: ['evidence/graph'],
      summary: 'Returns evidence graph object for a given association',
      description: 'Note that every association is assumed to have a unique ID',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
    .output(z.array(GraphSchema)),
  getEvidenceGraphIdTable: oc
    .route({
      method: 'GET',
      path: '/evidence/graph/{id}/table',
      tags: ['evidence/graph'],
      summary: 'Returns evidence as a association_results object given an association',
      description: 'Note that every association is assumed to have a unique ID',
      successDescription: 'Success',
    })
    .input(
      z.object({ id: z.string(), is_publication: z.stringbool().default(false).exactOptional() }),
    )
    .output(z.array(AssociationResultsSchema)),
  getGenomeFeaturesWithinBuildReferenceBeginEnd: oc
    .route({
      method: 'GET',
      path: '/genome/features/within/{build}/{reference}/{begin}/{end}',
      tags: ['genome/features'],
      summary: 'Returns list of matches',
      successDescription: 'Success',
    })
    .input(
      z.object({ build: z.string(), reference: z.string(), begin: z.string(), end: z.string() }),
    )
    .output(z.array(SequenceFeatureSchema)),
  getGraphEdgesFromId: oc
    .route({
      method: 'GET',
      path: '/graph/edges/from/{id}',
      tags: ['graph'],
      summary: 'Returns edges emanating from a given node',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        depth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        direction: z.enum(['INCOMING', 'OUTGOING', 'BOTH']).default('BOTH').exactOptional(),
        relationship_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        entail: z.stringbool().default(false).exactOptional(),
        graph: z.enum(['data', 'ontology']).default('data').exactOptional(),
      }),
    )
    .output(z.array(GraphSchema)),
  getGraphNodeId: oc
    .route({
      method: 'GET',
      path: '/graph/node/{id}',
      tags: ['graph'],
      summary: 'Returns a graph node',
      description:
        'A node is an abstract representation of some kind of entity. The entity may be a physical thing such as a patient,\na molecular entity such as a gene or protein, or a conceptual entity such as a class from an ontology.',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
    .output(z.array(BioObjectSchema)),
  getIdentifierMapperSourceTarget: oc
    .route({
      method: 'GET',
      path: '/identifier/mapper/{source}/{target}/',
      tags: ['identifier/mapper'],
      summary: 'TODO maps a list of identifiers from a source to a target',
      successDescription: 'Success',
    })
    .input(z.object({ source: z.string(), target: z.string() }))
    .output(z.array(AssociationSchema)),
  getIdentifierPrefixes: oc.route({
    method: 'GET',
    path: '/identifier/prefixes/',
    tags: ['identifier/prefixes'],
    summary: 'Returns list of prefixes',
    successDescription: 'Success',
  }),
  getIdentifierPrefixesContractUri: oc
    .route({
      method: 'GET',
      path: '/identifier/prefixes/contract/{uri}',
      tags: ['identifier/prefixes'],
      summary: 'Returns contracted URI',
      successDescription: 'Success',
    })
    .input(z.object({ uri: z.string() })),
  getIdentifierPrefixesExpandId: oc
    .route({
      method: 'GET',
      path: '/identifier/prefixes/expand/{id}',
      tags: ['identifier/prefixes'],
      summary: 'Returns expanded URI',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() })),
  getIndividualPedigreeId: oc
    .route({
      method: 'GET',
      path: '/individual/pedigree/{id}',
      tags: ['individual'],
      summary: 'Returns list of matches',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
    .output(z.array(AssociationSchema)),
  getIndividualId: oc
    .route({
      method: 'GET',
      path: '/individual/{id}',
      tags: ['individual'],
      summary: 'Returns list of matches',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
    .output(z.array(AssociationSchema)),
  getMartCaseObjectCategoryTaxon: oc
    .route({
      method: 'GET',
      path: '/mart/case/{object_category}/{taxon}',
      tags: ['mart'],
      summary: 'Bulk download of case associations',
      description:
        'NOTE: this route has a limiter on it, you may be restricted in the number of downloads per hour. Use carefully.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        taxon: z.string(),
        object_category: z.string(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
  getMartDiseaseObjectCategoryTaxon: oc
    .route({
      method: 'GET',
      path: '/mart/disease/{object_category}/{taxon}',
      tags: ['mart'],
      summary: 'Bulk download of disease associations',
      description:
        'NOTE: this route has a limiter on it, you may be restricted in the number of downloads per hour. Use carefully.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        taxon: z.string(),
        object_category: z.string(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
  getMartGeneObjectCategoryTaxon: oc
    .route({
      method: 'GET',
      path: '/mart/gene/{object_category}/{taxon}',
      tags: ['mart'],
      summary: 'Bulk download of gene associations',
      description:
        'NOTE: this route has a limiter on it, you may be restricted in the number of downloads per hour. Use carefully.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        taxon: z.string(),
        object_category: z.string(),
        slim: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
  getMartOrthologTaxon1Taxon2: oc
    .route({
      method: 'GET',
      path: '/mart/ortholog/{taxon1}/{taxon2}',
      tags: ['mart'],
      summary: 'Bulk download of orthologs',
      successDescription: 'Success',
    })
    .input(z.object({ taxon2: z.string(), taxon1: z.string() })),
  getMartParalogTaxon1Taxon2: oc
    .route({
      method: 'GET',
      path: '/mart/paralog/{taxon1}/{taxon2}',
      tags: ['mart'],
      summary: 'Bulk download of paralogs',
      successDescription: 'Success',
    })
    .input(z.object({ taxon2: z.string(), taxon1: z.string() })),
  getMetadataDatasets: oc.route({
    method: 'GET',
    path: '/metadata/datasets',
    tags: ['metadata'],
    summary: 'Get metadata for all datasets from SciGraph',
    successDescription: 'Success',
  }),
  postMmeDisease: oc
    .route({
      method: 'POST',
      path: '/mme/disease',
      tags: ['mme'],
      summary: 'Match a patient to diseases based on their phenotypes',
      successDescription: 'Success',
    })
    .input(MmeSchema),
  postMmeFly: oc
    .route({
      method: 'POST',
      path: '/mme/fly',
      tags: ['mme'],
      summary: 'Match a patient to fruit fly genes based on similar phenotypes',
      successDescription: 'Success',
    })
    .input(MmeSchema),
  postMmeMouse: oc
    .route({
      method: 'POST',
      path: '/mme/mouse',
      tags: ['mme'],
      summary: 'Match a patient to mouse genes based on similar phenotypes',
      successDescription: 'Success',
    })
    .input(MmeSchema),
  postMmeNematode: oc
    .route({
      method: 'POST',
      path: '/mme/nematode',
      tags: ['mme'],
      summary: 'Match a patient to nematode genes based on similar phenotypes',
      successDescription: 'Success',
    })
    .input(MmeSchema),
  postMmeZebrafish: oc
    .route({
      method: 'POST',
      path: '/mme/zebrafish',
      tags: ['mme'],
      summary: 'Match a patient to zebrafish genes based on similar phenotypes',
      successDescription: 'Success',
    })
    .input(MmeSchema),
  getNlpAnnotate: oc
    .route({
      method: 'GET',
      path: '/nlp/annotate/',
      tags: ['nlp/annotate'],
      summary: 'Annotate a given text using SciGraph annotator',
      successDescription: 'Success',
    })
    .input(
      z.object({
        content: z.string().exactOptional(),
        include_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_length: z.string().default('4').exactOptional(),
        longest_only: z.stringbool().default(false).exactOptional(),
        include_abbreviation: z.stringbool().default(false).exactOptional(),
        include_acronym: z.stringbool().default(false).exactOptional(),
        include_numbers: z.stringbool().default(false).exactOptional(),
      }),
    ),
  postNlpAnnotate: oc
    .route({
      method: 'POST',
      path: '/nlp/annotate/',
      tags: ['nlp/annotate'],
      summary: 'Annotate a given text using SciGraph annotator',
      successDescription: 'Success',
    })
    .input(
      z.object({
        content: z.string().exactOptional(),
        include_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_length: z.string().default('4').exactOptional(),
        longest_only: z.stringbool().default(false).exactOptional(),
        include_abbreviation: z.stringbool().default(false).exactOptional(),
        include_acronym: z.stringbool().default(false).exactOptional(),
        include_numbers: z.stringbool().default(false).exactOptional(),
      }),
    ),
  getNlpAnnotateEntities: oc
    .route({
      method: 'GET',
      path: '/nlp/annotate/entities',
      tags: ['nlp/annotate'],
      summary:
        'Annotate a given content using SciGraph annotator and get all entities from content',
      successDescription: 'Success',
    })
    .input(
      z.object({
        content: z.string().exactOptional(),
        include_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_length: z.string().default('4').exactOptional(),
        longest_only: z.stringbool().default(false).exactOptional(),
        include_abbreviation: z.stringbool().default(false).exactOptional(),
        include_acronym: z.stringbool().default(false).exactOptional(),
        include_numbers: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(EntityAnnotationResultSchema),
  postNlpAnnotateEntities: oc
    .route({
      method: 'POST',
      path: '/nlp/annotate/entities',
      tags: ['nlp/annotate'],
      summary:
        'Annotate a given content using SciGraph annotator and get all entities from content',
      successDescription: 'Success',
    })
    .input(
      z.object({
        content: z.string().exactOptional(),
        include_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude_category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        min_length: z.string().default('4').exactOptional(),
        longest_only: z.stringbool().default(false).exactOptional(),
        include_abbreviation: z.stringbool().default(false).exactOptional(),
        include_acronym: z.stringbool().default(false).exactOptional(),
        include_numbers: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(EntityAnnotationResultSchema),
  getOntolIdentifier: oc
    .route({
      method: 'GET',
      path: '/ontol/identifier/',
      tags: ['ontol/identifier'],
      summary: 'Fetches a map from CURIEs/IDs to labels',
      successDescription: 'Success',
    })
    .input(
      z.object({
        label: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
  postOntolIdentifier: oc
    .route({
      method: 'POST',
      path: '/ontol/identifier/',
      tags: ['ontol/identifier'],
      summary: 'Fetches a map from CURIEs/IDs to labels',
      description:
        "Takes 'label' list argument either as a querystring argument or as a key\nin the POST body when content-type is application/json.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        label: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
  getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxon: oc
    .route({
      method: 'GET',
      path: '/ontol/information_content/{subject_category}/{object_category}/{subject_taxon}',
      tags: ['ontol'],
      summary: 'Returns information content (IC) for a set of relevant ontology classes',
      description:
        '```\nIC = -log2( freq(t) / popSize )\n```\n\nHere the frequency and population is calculated for a particular dataset:\ne.g. all human disease-phenotype associations',
      successDescription: 'Success',
    })
    .input(
      z.object({
        subject_category: z.string(),
        object_category: z.string(),
        subject_taxon: z.string(),
        evidence: z.string().exactOptional(),
      }),
    ),
  getOntolLabeler: oc
    .route({
      method: 'GET',
      path: '/ontol/labeler/',
      tags: ['ontol/labeler'],
      summary: 'Fetches a map from CURIEs/IDs to labels',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
  getOntolSubgraphOntologyNode: oc
    .route({
      method: 'GET',
      path: '/ontol/subgraph/{ontology}/{node}',
      tags: ['ontol'],
      summary: 'Extract a subgraph from an ontology',
      successDescription: 'Success',
    })
    .input(
      z.object({
        node: z.string(),
        ontology: z.string(),
        cnode: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_ancestors: z.stringbool().default(true).exactOptional(),
        include_descendants: z.stringbool().exactOptional(),
        relation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['subClassOf', 'BFO:0000050'])
          .exactOptional(),
        include_meta: z.stringbool().default(false).exactOptional(),
      }),
    ),
  postOntolSubgraphOntologyNode: oc
    .route({
      method: 'POST',
      path: '/ontol/subgraph/{ontology}/{node}',
      tags: ['ontol'],
      summary: 'Extract a subgraph from an ontology',
      successDescription: 'Success',
    })
    .input(
      z.object({
        node: z.string(),
        ontology: z.string(),
        cnode: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_ancestors: z.stringbool().default(true).exactOptional(),
        include_descendants: z.stringbool().exactOptional(),
        relation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['subClassOf', 'BFO:0000050'])
          .exactOptional(),
        include_meta: z.stringbool().default(false).exactOptional(),
      }),
    ),
  getOntologySharedSubjectObject: oc
    .route({
      method: 'GET',
      path: '/ontology/shared/{subject}/{object}',
      tags: ['ontology'],
      summary: 'Returns the ancestor ontology terms shared by two ontology terms',
      successDescription: 'Success',
    })
    .input(z.object({ subject: z.string(), object: z.string() })),
  getOntologySubsetId: oc
    .route({
      method: 'GET',
      path: '/ontology/subset/{id}',
      tags: ['ontology'],
      summary: 'Returns meta data of an ontology subset (slim)',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() })),
  getOntologyTermId: oc
    .route({
      method: 'GET',
      path: '/ontology/term/{id}',
      tags: ['ontology'],
      summary: 'Returns meta data of an ontology term',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() })),
  getOntologyTermIdGraph: oc
    .route({
      method: 'GET',
      path: '/ontology/term/{id}/graph',
      tags: ['ontology'],
      summary: 'Returns graph of an ontology term',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        graph_type: z
          .enum([
            'topology_graph',
            'regulates_transitivity_graph',
            'neighborhood_graph',
            'neighborhood_limited_graph',
          ])
          .default('topology_graph')
          .exactOptional(),
      }),
    ),
  getOntologyTermIdSubgraph: oc
    .route({
      method: 'GET',
      path: '/ontology/term/{id}/subgraph',
      tags: ['ontology'],
      summary: 'Extract a subgraph from an ontology term',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        cnode: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_ancestors: z.stringbool().default(true).exactOptional(),
        include_descendants: z.stringbool().exactOptional(),
        relation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['subClassOf', 'BFO:0000050'])
          .exactOptional(),
        include_meta: z.stringbool().default(false).exactOptional(),
      }),
    ),
  getOntologyTermIdSubsets: oc
    .route({
      method: 'GET',
      path: '/ontology/term/{id}/subsets',
      tags: ['ontology'],
      summary: 'Returns subsets (slims) associated to an ontology term',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() })),
  getOwlOntologyDlqueryQuery: oc
    .route({
      method: 'GET',
      path: '/owl/ontology/dlquery/{query}',
      tags: ['owl/ontology'],
      summary: 'Placeholder - use OWLery for now',
      successDescription: 'Success',
    })
    .input(z.object({ query: z.string() }))
    .output(z.array(AssociationSchema)),
  getOwlOntologySparqlQuery: oc
    .route({
      method: 'GET',
      path: '/owl/ontology/sparql/{query}',
      tags: ['owl/ontology'],
      summary: 'Placeholder - use direct SPARQL endpoint for now',
      successDescription: 'Success',
    })
    .input(z.object({ query: z.string() }))
    .output(z.array(AssociationSchema)),
  getPairSimJaccardId1Id2: oc
    .route({
      method: 'GET',
      path: '/pair/sim/jaccard/{id1}/{id2}',
      tags: ['pair/sim'],
      summary: 'Get pairwise similarity',
      successDescription: 'Success',
    })
    .input(
      z.object({ id2: z.string(), id1: z.string(), object_category: z.string().exactOptional() }),
    ),
  getRelationUsage: oc
    .route({
      method: 'GET',
      path: '/relation/usage/',
      tags: ['relation/usage'],
      summary: 'All relations used plus count of associations',
      successDescription: 'Success',
    })
    .input(
      z.object({ subject_taxon: z.string().exactOptional(), evidence: z.string().exactOptional() }),
    )
    .output(z.array(AssociationResultsSchema)),
  getRelationUsageBetweenSubjectCategoryObjectCategory: oc
    .route({
      method: 'GET',
      path: '/relation/usage/between/{subject_category}/{object_category}',
      tags: ['relation/usage'],
      summary: 'All relations used plus count of associations',
      successDescription: 'Success',
    })
    .input(
      z.object({
        subject_category: z.string(),
        object_category: z.string(),
        subject_taxon: z.string().exactOptional(),
        evidence: z.string().exactOptional(),
      }),
    )
    .output(z.array(AssociationResultsSchema)),
  getRelationUsagePivot: oc
    .route({
      method: 'GET',
      path: '/relation/usage/pivot',
      tags: ['relation/usage'],
      summary: 'Relation usage count for all subj x obj category combinations',
      successDescription: 'Success',
    })
    .input(
      z.object({ subject_taxon: z.string().exactOptional(), evidence: z.string().exactOptional() }),
    )
    .output(z.array(AssociationResultsSchema)),
  getRelationUsagePivotLabel: oc
    .route({
      method: 'GET',
      path: '/relation/usage/pivot/label',
      tags: ['relation/usage'],
      summary: 'Relation usage count for all subj x obj category combinations, showing label',
      successDescription: 'Success',
    })
    .input(
      z.object({ subject_taxon: z.string().exactOptional(), evidence: z.string().exactOptional() }),
    )
    .output(z.array(AssociationResultsSchema)),
  getSearchEntityAutocompleteTerm: oc
    .route({
      method: 'GET',
      path: '/search/entity/autocomplete/{term}',
      tags: ['search'],
      summary: 'Returns list of matching concepts or entities using lexical search',
      successDescription: 'Success',
    })
    .input(
      z.object({
        term: z.string(),
        fq: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        prefix: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_eqs: z.stringbool().default(false).exactOptional(),
        boost_fx: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        boost_q: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        start: z.string().default('0').exactOptional(),
        highlight_class: z.string().exactOptional(),
        min_match: z.string().exactOptional(),
        exclude_groups: z.stringbool().default(false).exactOptional(),
        minimal_tokenizer: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(AutocompleteResultsSchema),
  getSearchEntityHpoPlTerm: oc
    .route({
      method: 'GET',
      path: '/search/entity/hpo-pl/{term}',
      tags: ['search'],
      summary: 'Returns list of matching concepts or entities using lexical search',
      successDescription: 'Success',
    })
    .input(
      z.object({
        term: z.string(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        start: z.string().default('0').exactOptional(),
        phenotype_group: z.string().exactOptional(),
        phenotype_group_label: z.string().exactOptional(),
        anatomical_system: z.string().exactOptional(),
        anatomical_system_label: z.string().exactOptional(),
        highlight_class: z.string().exactOptional(),
      }),
    )
    .output(LayResultsSchema),
  getSearchEntityTerm: oc
    .route({
      method: 'GET',
      path: '/search/entity/{term}',
      tags: ['search'],
      summary: 'Returns list of matching concepts or entities using lexical search',
      successDescription: 'Success',
    })
    .input(
      z.object({
        term: z.string(),
        fq: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        prefix: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_eqs: z.stringbool().default(false).exactOptional(),
        boost_fx: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        boost_q: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        start: z.string().default('0').exactOptional(),
        highlight_class: z.string().exactOptional(),
        min_match: z.string().exactOptional(),
        exclude_groups: z.stringbool().default(false).exactOptional(),
        minimal_tokenizer: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(SearchResultSchema),
  getSimCompare: oc
    .route({
      method: 'GET',
      path: '/sim/compare',
      tags: ['sim'],
      summary: 'Compare a reference profile vs one profiles',
      successDescription: 'Success',
    })
    .input(
      z.object({
        is_feature_set: z.stringbool().default(true).exactOptional(),
        metric: z
          .enum(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik'])
          .default('phenodigm')
          .exactOptional(),
        ref_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        query_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    )
    .output(SimResultSchema),
  postSimCompare: oc
    .route({
      method: 'POST',
      path: '/sim/compare',
      tags: ['sim'],
      summary: 'Compare a reference profile vs one or more profiles',
      successDescription: 'Success',
    })
    .input(CompareInputSchema)
    .output(SimResultSchema),
  getSimScore: oc
    .route({
      method: 'GET',
      path: '/sim/score',
      tags: ['sim'],
      summary: 'Get annotation score',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        absent_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    )
    .output(SufficiencyOutputSchema),
  postSimScore: oc
    .route({
      method: 'POST',
      path: '/sim/score',
      tags: ['sim'],
      summary: 'Get annotation score',
      successDescription: 'Success',
    })
    .input(SufficiencyPostInputSchema)
    .output(SufficiencyOutputSchema),
  getSimSearch: oc
    .route({
      method: 'GET',
      path: '/sim/search',
      tags: ['sim'],
      summary: 'Search for phenotypically similar diseases or model genes',
      successDescription: 'Success',
    })
    .input(
      z.object({
        is_feature_set: z.stringbool().default(true).exactOptional(),
        metric: z
          .enum(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik'])
          .default('phenodigm')
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        taxon: z.string().exactOptional(),
      }),
    )
    .output(SimResultSchema),
  getVariationSet: oc
    .route({
      method: 'GET',
      path: '/variation/set/',
      tags: ['variation/set'],
      summary: 'Returns list of variant sets',
      successDescription: 'Success',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(2),
              z.literal(10),
              z.literal(20),
              z.literal(30),
              z.literal(40),
              z.literal(50),
            ]),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(PageOfVariantSetsSchema),
  postVariationSet: oc
    .route({
      method: 'POST',
      path: '/variation/set/',
      tags: ['variation/set'],
      summary: 'Creates a new variant set',
      successDescription: 'Success',
    })
    .input(VariantSetSchema),
  getVariationSetAnalyzeId: oc
    .route({
      method: 'GET',
      path: '/variation/set/analyze/{id}',
      tags: ['variation/set'],
      summary: 'Returns list of matches',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
    .output(z.array(AssociationSchema)),
  getVariationSetArchiveYearMonthDay: oc
    .route({
      method: 'GET',
      path: '/variation/set/archive/{year}/{month}/{day}',
      tags: ['variation/set'],
      summary: 'Returns list of variant sets from a specified time period',
      successDescription: 'Success',
    })
    .input(
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        month: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        day: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(2),
              z.literal(10),
              z.literal(20),
              z.literal(30),
              z.literal(40),
              z.literal(50),
            ]),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(PageOfVariantSetsSchema),
  getVariationSetId: oc
    .route({
      method: 'GET',
      path: '/variation/set/{id}',
      tags: ['variation/set'],
      summary: 'Returns a variant set',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
    .output(VariantSetSchema),
  putVariationSetId: oc
    .route({
      method: 'PUT',
      path: '/variation/set/{id}',
      tags: ['variation/set'],
      summary: 'Updates a variant set',
      successStatus: 204,
      successDescription: 'VariantSet successfully updated.',
    })
    .input(
      z.object({
        id: z.string(),
        body: z.string().meta({ description: 'Article content' }),
        category: z.string().exactOptional(),
        category_id: z.int().exactOptional(),
        pub_date: z.iso.datetime({ offset: true }).exactOptional(),
        title: z.string().meta({ description: 'Article title' }),
      }),
    ),
  deleteVariationSetId: oc
    .route({
      method: 'DELETE',
      path: '/variation/set/{id}',
      tags: ['variation/set'],
      summary: 'Deletes variant set',
      successStatus: 204,
      successDescription: 'VariantSet successfully deleted.',
    })
    .input(z.object({ id: z.string() })),
}
