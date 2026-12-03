import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AnnotatedGeneRequestSchema,
  AnnotationRequestSchema,
  EnrichmentGeneRequestSchema,
  EnrichmentRequestSchema,
  OrthologRequestSchema,
  RGDIDListRequestSchema,
} from './components'

export const contract = {
  getAgrAffectedGenomicModelsTaxonId: oc
    .route({
      method: 'GET',
      path: '/agr/affectedGenomicModels/{taxonId}',
      tags: ['AGR'],
      summary:
        'Get affected genomic models (rat strains with gene alleles) submitted by RGD to AGR by taxonId',
    })
    .input(type({ taxonId: type('string') })),
  getAgrAllelesTaxonId: oc
    .route({
      method: 'GET',
      path: '/agr/alleles/{taxonId}',
      tags: ['AGR'],
      summary: 'Get gene allele records submitted by RGD to AGR by taxonId',
    })
    .input(type({ taxonId: type('string') })),
  getAgrExpressionTaxonId: oc
    .route({
      method: 'GET',
      path: '/agr/expression/{taxonId}',
      tags: ['AGR'],
      summary: 'Get expression annotations submitted by RGD to AGR by taxonId',
    })
    .input(type({ taxonId: type('string') })),
  getAgrPhenotypesTaxonId: oc
    .route({
      method: 'GET',
      path: '/agr/phenotypes/{taxonId}',
      tags: ['AGR'],
      summary: 'Get phenotype annotations submitted by RGD to AGR by taxonId',
    })
    .input(type({ taxonId: type('string') })),
  getAgrVariantsTaxonId: oc
    .route({
      method: 'GET',
      path: '/agr/variants/{taxonId}',
      tags: ['AGR'],
      summary: 'Get basic variant records submitted by RGD to AGR by taxonId',
    })
    .input(type({ taxonId: type('string') })),
  getAgrTaxonId: oc
    .route({
      method: 'GET',
      path: '/agr/{taxonId}',
      tags: ['AGR'],
      summary: 'Get gene records submitted by RGD to AGR by taxonId',
    })
    .input(type({ taxonId: type('string') })),
  postAnnotations: oc
    .route({
      method: 'POST',
      path: '/annotations/',
      tags: ['Annotation'],
      summary: 'Return a list of genes annotated to an ontology term',
    })
    .input(AnnotationRequestSchema),
  getAnnotationsAccIdRgdId: oc
    .route({
      method: 'GET',
      path: '/annotations/accId/{rgdId}',
      tags: ['Annotation'],
      summary: 'Returns a list ontology term accession IDs annotated to an rgd object',
    })
    .input(
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getAnnotationsCountAccIdIncludeChildren: oc
    .route({
      method: 'GET',
      path: '/annotations/count/{accId}/{includeChildren}',
      tags: ['Annotation'],
      summary: 'Returns annotation count for ontology accession ID',
    })
    .input(
      type({
        accId: type('string'),
        includeChildren: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildren: oc
    .route({
      method: 'GET',
      path: '/annotations/count/{accId}/{speciesTypeKey}/{includeChildren}',
      tags: ['Annotation'],
      summary: 'Returns annotation count for ontology accession ID and speicies',
    })
    .input(
      type({
        accId: type('string'),
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        includeChildren: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectType: oc
    .route({
      method: 'GET',
      path: '/annotations/count/{accId}/{speciesTypeKey}/{includeChildren}/{objectType}',
      tags: ['Annotation'],
      summary: 'Returns annotation count for ontology accession ID and object type',
    })
    .input(
      type({
        accId: type('string'),
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        includeChildren: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        objectType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getAnnotationsReferenceRefRgdId: oc
    .route({
      method: 'GET',
      path: '/annotations/reference/{refRgdId}',
      tags: ['Annotation'],
      summary: 'Returns a list of annotations for a reference',
    })
    .input(
      type({
        refRgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getAnnotationsRgdIdRgdId: oc
    .route({
      method: 'GET',
      path: '/annotations/rgdId/{rgdId}',
      tags: ['Annotation'],
      summary: 'Returns a list of annotations by RGD ID',
    })
    .input(
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getAnnotationsRgdIdRgdIdOntologyPrefix: oc
    .route({
      method: 'GET',
      path: '/annotations/rgdId/{rgdId}/{ontologyPrefix}',
      tags: ['Annotation'],
      summary: 'Returns a list of annotations by RGD ID and ontology prefix',
    })
    .input(
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ontologyPrefix: type('string'),
      }),
    ),
  getAnnotationsAccIdRgdId: oc
    .route({
      method: 'GET',
      path: '/annotations/{accId}/{rgdId}',
      tags: ['Annotation'],
      summary: 'Returns a list of annotations by RGD ID and ontology term accession ID',
    })
    .input(
      type({
        accId: type('string'),
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getAnnotationsAccIdSpeciesTypeKeyIncludeChildren: oc
    .route({
      method: 'GET',
      path: '/annotations/{accId}/{speciesTypeKey}/{includeChildren}',
      tags: ['Annotation'],
      summary: "Returns a list annotations for an ontology term or a term and it's children",
    })
    .input(
      type({
        accId: type('string'),
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        includeChildren: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postEnrichmentAnnotatedGenes: oc
    .route({
      method: 'POST',
      path: '/enrichment/annotatedGenes',
      tags: ['enrichment-web-service'],
      summary:
        'Return a list of genes annotated to the term.Genes are rgdids separated by comma.Species type is an integer value.term is the ontology',
    })
    .input(EnrichmentGeneRequestSchema),
  postEnrichmentData: oc
    .route({
      method: 'POST',
      path: '/enrichment/data',
      tags: ['enrichment-web-service'],
      summary:
        'Return a chart of ontology terms annotated to the genes.Genes are rgdids separated by comma.Species type is an integer value.Aspect is the Ontology group',
    })
    .input(EnrichmentRequestSchema),
  getGenesAffyIdAffyIdSpeciesTypeKey: oc
    .route({
      method: 'GET',
      path: '/genes/affyId/{affyId}/{speciesTypeKey}',
      tags: ['Gene'],
      summary: 'Return a list of genes for an affymetrix ID',
    })
    .input(
      type({
        affyId: type('string'),
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getGenesAliasAliasSymbolSpeciesTypeKey: oc
    .route({
      method: 'GET',
      path: '/genes/alias/{aliasSymbol}/{speciesTypeKey}',
      tags: ['Gene'],
      summary: 'Return a list of genes for an alias and species',
    })
    .input(
      type({
        aliasSymbol: type('string'),
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getGenesAlleleRgdId: oc
    .route({
      method: 'GET',
      path: '/genes/allele/{rgdId}',
      tags: ['Gene'],
      summary: 'Return a list of gene alleles',
    })
    .input(
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postGenesAnnotation: oc
    .route({
      method: 'POST',
      path: '/genes/annotation',
      tags: ['Gene'],
      summary: 'Return a list of genes annotated to an ontology term',
    })
    .input(AnnotatedGeneRequestSchema),
  getGenesAnnotationAccId: oc
    .route({
      method: 'GET',
      path: '/genes/annotation/{accId}',
      tags: ['Gene'],
      summary: 'Return a list of genes annotated to an ontology term',
    })
    .input(type({ accId: type('string') })),
  getGenesAnnotationAccIdSpeciesTypeKey: oc
    .route({
      method: 'GET',
      path: '/genes/annotation/{accId}/{speciesTypeKey}',
      tags: ['Gene'],
      summary: 'Return a list of genes annotated to an ontology term',
    })
    .input(
      type({
        accId: type('string'),
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getGenesKeywordKeywordSpeciesTypeKey: oc
    .route({
      method: 'GET',
      path: '/genes/keyword/{keyword}/{speciesTypeKey}',
      tags: ['Gene'],
      summary: 'Return a list of genes by keyword and species type key',
    })
    .input(
      type({
        keyword: type('string'),
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getGenesMapMapKey: oc
    .route({
      method: 'GET',
      path: '/genes/map/{mapKey}',
      tags: ['Gene'],
      summary: 'Return a list of all genes with position information for an assembly',
    })
    .input(
      type({
        mapKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getGenesMappedChrStartStopMapKey: oc
    .route({
      method: 'GET',
      path: '/genes/mapped/{chr}/{start}/{stop}/{mapKey}',
      tags: ['Gene'],
      summary: 'Return a list of genes position and map key',
    })
    .input(
      type({
        chr: type('string'),
        start: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        stop: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        mapKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postGenesOrthologs: oc
    .route({
      method: 'POST',
      path: '/genes/orthologs',
      tags: ['Gene'],
      summary: 'Return a list of gene orthologs',
    })
    .input(OrthologRequestSchema),
  getGenesOrthologsRgdId: oc
    .route({
      method: 'GET',
      path: '/genes/orthologs/{rgdId}',
      tags: ['Gene'],
      summary: 'Return a list of gene orthologs',
    })
    .input(
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getGenesRegionChrStartStopMapKey: oc
    .route({
      method: 'GET',
      path: '/genes/region/{chr}/{start}/{stop}/{mapKey}',
      tags: ['Gene'],
      summary: 'Return a list of genes in region',
    })
    .input(
      type({
        chr: type('string'),
        start: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        stop: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        mapKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getGenesSpeciesSpeciesTypeKey: oc
    .route({
      method: 'GET',
      path: '/genes/species/{speciesTypeKey}',
      tags: ['Gene'],
      summary: 'Return a list of all genes for a species in RGD',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getGenesChrStartStopMapKey: oc
    .route({
      method: 'GET',
      path: '/genes/{chr}/{start}/{stop}/{mapKey}',
      tags: ['Gene'],
      summary: 'Return a list of genes position and map key',
    })
    .input(
      type({
        chr: type('string'),
        start: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        stop: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        mapKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getGenesRgdId: oc
    .route({
      method: 'GET',
      path: '/genes/{rgdId}',
      tags: ['Gene'],
      summary: 'Get a gene record by RGD ID',
    })
    .input(
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getGenesSymbolSpeciesTypeKey: oc
    .route({
      method: 'GET',
      path: '/genes/{symbol}/{speciesTypeKey}',
      tags: ['Gene'],
      summary: 'Get a gene record by symbol and species type key',
    })
    .input(
      type({
        symbol: type('string'),
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getLookupGeneTypes: oc.route({
    method: 'GET',
    path: '/lookup/geneTypes',
    tags: ['Lookup'],
    summary: 'Returns a list of gene types avialable in RGD',
  }),
  postLookupIdMapEnsemblGene: oc
    .route({
      method: 'POST',
      path: '/lookup/id/map/EnsemblGene',
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to Ensembl Gene IDs',
    })
    .input(RGDIDListRequestSchema),
  getLookupIdMapEnsemblGeneRgdId: oc
    .route({
      method: 'GET',
      path: '/lookup/id/map/EnsemblGene/{rgdId}',
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to an Ensembl Gene  ID',
    })
    .input(
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postLookupIdMapEnsemblProtein: oc
    .route({
      method: 'POST',
      path: '/lookup/id/map/EnsemblProtein',
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to Ensembl Protein IDs',
    })
    .input(RGDIDListRequestSchema),
  getLookupIdMapEnsemblProteinRgdId: oc
    .route({
      method: 'GET',
      path: '/lookup/id/map/EnsemblProtein/{rgdId}',
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to an Ensembl Protein ID',
    })
    .input(
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postLookupIdMapEnsemblTranscript: oc
    .route({
      method: 'POST',
      path: '/lookup/id/map/EnsemblTranscript',
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to Ensembl Transcript IDs',
    })
    .input(RGDIDListRequestSchema),
  getLookupIdMapEnsemblTranscriptRgdId: oc
    .route({
      method: 'GET',
      path: '/lookup/id/map/EnsemblTranscript/{rgdId}',
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to an Ensembl Transcript ID',
    })
    .input(
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postLookupIdMapGTEx: oc
    .route({
      method: 'POST',
      path: '/lookup/id/map/GTEx',
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to GTEx IDs',
    })
    .input(RGDIDListRequestSchema),
  getLookupIdMapGTExRgdId: oc
    .route({
      method: 'GET',
      path: '/lookup/id/map/GTEx/{rgdId}',
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to an GTEx ID',
    })
    .input(
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postLookupIdMapGenBankNucleotide: oc
    .route({
      method: 'POST',
      path: '/lookup/id/map/GenBankNucleotide',
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to GenBank Nucleotide IDs',
    })
    .input(RGDIDListRequestSchema),
  getLookupIdMapGenBankNucleotideRgdId: oc
    .route({
      method: 'GET',
      path: '/lookup/id/map/GenBankNucleotide/{rgdId}',
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to a GenBank Nucleotide ID',
    })
    .input(
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postLookupIdMapGenBankProtein: oc
    .route({
      method: 'POST',
      path: '/lookup/id/map/GenBankProtein',
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to GenBank Protein IDs',
    })
    .input(RGDIDListRequestSchema),
  getLookupIdMapGenBankProteinRgdId: oc
    .route({
      method: 'GET',
      path: '/lookup/id/map/GenBankProtein/{rgdId}',
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to a GenBank Protein ID',
    })
    .input(
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postLookupIdMapHGNC: oc
    .route({
      method: 'POST',
      path: '/lookup/id/map/HGNC',
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to HGNC IDs',
    })
    .input(RGDIDListRequestSchema),
  getLookupIdMapHGNCRgdId: oc
    .route({
      method: 'GET',
      path: '/lookup/id/map/HGNC/{rgdId}',
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to an HGNC ID',
    })
    .input(
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postLookupIdMapMGI: oc
    .route({
      method: 'POST',
      path: '/lookup/id/map/MGI',
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to MGI IDs',
    })
    .input(RGDIDListRequestSchema),
  getLookupIdMapMGIRgdId: oc
    .route({
      method: 'GET',
      path: '/lookup/id/map/MGI/{rgdId}',
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to an MGI ID',
    })
    .input(
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postLookupIdMapNCBIGene: oc
    .route({
      method: 'POST',
      path: '/lookup/id/map/NCBIGene',
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to NCBI Gene IDs',
    })
    .input(RGDIDListRequestSchema),
  getLookupIdMapNCBIGeneRgdId: oc
    .route({
      method: 'GET',
      path: '/lookup/id/map/NCBIGene/{rgdId}',
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to an NCBI Gene ID',
    })
    .input(
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  postLookupIdMapUniProt: oc
    .route({
      method: 'POST',
      path: '/lookup/id/map/UniProt',
      tags: ['Lookup'],
      summary: 'Translate RGD IDs to UniProt IDs',
    })
    .input(RGDIDListRequestSchema),
  getLookupIdMapUniProtRgdId: oc
    .route({
      method: 'GET',
      path: '/lookup/id/map/UniProt/{rgdId}',
      tags: ['Lookup'],
      summary: 'Translate an RGD ID to a UniProt ID',
    })
    .input(
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getLookupMapsSpeciesTypeKey: oc
    .route({
      method: 'GET',
      path: '/lookup/maps/{speciesTypeKey}',
      tags: ['Lookup'],
      summary: 'Return a list assembly maps for a species',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getLookupSpeciesTypeKeys: oc.route({
    method: 'GET',
    path: '/lookup/speciesTypeKeys',
    tags: ['Lookup'],
    summary: 'Return a Map of species type keys available in RGD',
  }),
  getLookupStandardUnitAccId: oc
    .route({
      method: 'GET',
      path: '/lookup/standardUnit/{accId}',
      tags: ['Lookup'],
      summary: 'Return a standardUnit for an ontology if it exists',
    })
    .input(type({ accId: type('string') })),
  getMapsChrChromosomeMapKey: oc
    .route({
      method: 'GET',
      path: '/maps/chr/{chromosome}/{mapKey}',
      tags: ['Chromosome', 'Map'],
      summary: 'Return a list of chromosomes',
    })
    .input(
      type({
        chromosome: type('string'),
        mapKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getMapsChrMapKey: oc
    .route({
      method: 'GET',
      path: '/maps/chr/{mapKey}',
      tags: ['Chromosome', 'Map'],
      summary: 'Return a list of chromosomes',
    })
    .input(
      type({
        mapKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getMapsSpeciesTypeKey: oc
    .route({
      method: 'GET',
      path: '/maps/{speciesTypeKey}',
      tags: ['Map'],
      summary: 'Return a list of assemblies',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getOntologyOntAccId: oc
    .route({
      method: 'GET',
      path: '/ontology/ont/{accId}',
      tags: ['Ontology'],
      summary: 'Returns child and parent terms for Accession ID',
    })
    .input(type({ accId: type('string') })),
  getOntologyTermAccId1AccId2: oc
    .route({
      method: 'GET',
      path: '/ontology/term/{accId1}/{accId2}',
      tags: ['Ontology'],
      summary: 'Returns true or false for terms',
    })
    .input(type({ accId1: type('string'), accId2: type('string') })),
  getOntologyTermAccId: oc
    .route({
      method: 'GET',
      path: '/ontology/term/{accId}',
      tags: ['Ontology'],
      summary: 'Returns term for Accession ID',
    })
    .input(type({ accId: type('string') })),
  getPathwaysDiagramsSearchSearchString: oc
    .route({
      method: 'GET',
      path: '/pathways/diagrams/search/{searchString}',
      tags: ['Pathway'],
      summary: 'Return a list of pathways based on search term',
    })
    .input(type({ searchString: type('string') })),
  getPathwaysDiagramsForCategoryCategory: oc
    .route({
      method: 'GET',
      path: '/pathways/diagramsForCategory/{category}',
      tags: ['Pathway'],
      summary: 'Return a list of pathways based on category provided',
    })
    .input(type({ category: type('string') })),
  getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermString: oc
    .route({
      method: 'GET',
      path: '/phenotype/phenominer/chart/{speciesTypeKey}/{refRgdId}/{termString}',
      tags: ['Quantitative Phenotype'],
      summary:
        'Return a list of quantitative phenotypes values based on a combination of Clinical Measurement, Experimental Condition, Rat Strain, and/or Measurement Method ontology terms.  Results will be all records that match all terms submitted.  Ontology ids should be submitted as a comma delimited list (ex. RS:0000029,CMO:0000155,CMO:0000139).  Species type is an integer value (3=rat, 4=chinchilla).  Reference RGD ID for a study works like a filter.',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        refRgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        termString: type('string'),
      }),
    ),
  getPhenotypePhenominerChartSpeciesTypeKeyTermString: oc
    .route({
      method: 'GET',
      path: '/phenotype/phenominer/chart/{speciesTypeKey}/{termString}',
      tags: ['Quantitative Phenotype'],
      summary:
        'Return a list of quantitative phenotypes values based on a combination of Clinical Measurement, Experimental Condition, Rat Strain, and/or Measurement Method ontology terms.  Results will be all records that match all terms submitted.  Ontology ids should be submitted as a comma delimited list (ex. RS:0000029,CMO:0000155,CMO:0000139).  Species type is an integer value (3=rat, 4=chinchilla)',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        termString: type('string'),
      }),
    ),
  getQtlsMappedChrStartStopMapKey: oc
    .route({
      method: 'GET',
      path: '/qtls/mapped/{chr}/{start}/{stop}/{mapKey}',
      tags: ['QTL'],
      summary: 'Returns a list QTL for given position and assembly map',
    })
    .input(
      type({
        chr: type('string'),
        start: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        stop: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        mapKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getQtlsChrStartStopMapKey: oc
    .route({
      method: 'GET',
      path: '/qtls/{chr}/{start}/{stop}/{mapKey}',
      tags: ['QTL'],
      summary: 'Returns a list QTL for given position and assembly map',
    })
    .input(
      type({
        chr: type('string'),
        start: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        stop: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        mapKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getQtlsRgdId: oc
    .route({
      method: 'GET',
      path: '/qtls/{rgdId}',
      tags: ['QTL'],
      summary: 'Return a QTL for provided RGD ID',
    })
    .input(
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getSslpsMappedChrStartStopMapKey: oc
    .route({
      method: 'GET',
      path: '/sslps/mapped/{chr}/{start}/{stop}/{mapKey}',
      tags: ['SSLP'],
      summary: 'Returns a list SSLP for given position and assembly map',
    })
    .input(
      type({
        chr: type('string'),
        start: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        stop: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        mapKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getStatsCountActiveObjectSpeciesTypeKeyDateYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/count/activeObject/{speciesTypeKey}/{dateYYYYMMDD}',
      tags: ['Statistics'],
      summary: 'Count of active objects by type, for specified species and date',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateYYYYMMDD: type('string'),
      }),
    ),
  getStatsCountGeneTypeSpeciesTypeKeyDateYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/count/geneType/{speciesTypeKey}/{dateYYYYMMDD}',
      tags: ['Statistics'],
      summary: 'Count of gene types, for specified species and date',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateYYYYMMDD: type('string'),
      }),
    ),
  getStatsCountObjectStatusSpeciesTypeKeyDateYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/count/objectStatus/{speciesTypeKey}/{dateYYYYMMDD}',
      tags: ['Statistics'],
      summary: 'Count of objects with given status, for specified species and date',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateYYYYMMDD: type('string'),
      }),
    ),
  getStatsCountObjectWithRefSeqSpeciesTypeKeyDateYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/count/objectWithRefSeq/{speciesTypeKey}/{dateYYYYMMDD}',
      tags: ['Statistics'],
      summary:
        'Count of objects with reference sequence(s), by object type, for specified species and date',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateYYYYMMDD: type('string'),
      }),
    ),
  getStatsCountObjectWithReferenceSpeciesTypeKeyDateYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/count/objectWithReference/{speciesTypeKey}/{dateYYYYMMDD}',
      tags: ['Statistics'],
      summary: 'Count of objects with reference, by object type, for specified species and date',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateYYYYMMDD: type('string'),
      }),
    ),
  getStatsCountObjectWithXdbSpeciesTypeKeyObjectKeyDateYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/count/objectWithXdb/{speciesTypeKey}/{objectKey}/{dateYYYYMMDD}',
      tags: ['Statistics'],
      summary:
        'Count of objects with external database ids, by database id, for specified species, object type and date',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        objectKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateYYYYMMDD: type('string'),
      }),
    ),
  getStatsCountProteinInteractionSpeciesTypeKeyDateYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/count/proteinInteraction/{speciesTypeKey}/{dateYYYYMMDD}',
      tags: ['Statistics'],
      summary: 'Count of protein interactions, for specified species and date',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateYYYYMMDD: type('string'),
      }),
    ),
  getStatsCountQtlInheritanceTypeSpeciesTypeKeyDateYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/count/qtlInheritanceType/{speciesTypeKey}/{dateYYYYMMDD}',
      tags: ['Statistics'],
      summary: 'Count of strains, by qtl inheritance type, for specified species and date',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateYYYYMMDD: type('string'),
      }),
    ),
  getStatsCountRetiredObjectSpeciesTypeKeyDateYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/count/retiredObject/{speciesTypeKey}/{dateYYYYMMDD}',
      tags: ['Statistics'],
      summary: 'Count of retired objects by type, for specified species and date',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateYYYYMMDD: type('string'),
      }),
    ),
  getStatsCountStrainTypeSpeciesTypeKeyDateYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/count/strainType/{speciesTypeKey}/{dateYYYYMMDD}',
      tags: ['Statistics'],
      summary: 'Count of strain types, for specified species and date',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateYYYYMMDD: type('string'),
      }),
    ),
  getStatsCountWithdrawnObjectSpeciesTypeKeyDateYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/count/withdrawnObject/{speciesTypeKey}/{dateYYYYMMDD}',
      tags: ['Statistics'],
      summary: 'Count of withdrawn objects by type, for specified species and date',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateYYYYMMDD: type('string'),
      }),
    ),
  getStatsCountXdbSpeciesTypeKeyDateYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/count/xdb/{speciesTypeKey}/{dateYYYYMMDD}',
      tags: ['Statistics'],
      summary: 'Count of external database ids, for specied species and date',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateYYYYMMDD: type('string'),
      }),
    ),
  getStatsDiffActiveObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/diff/activeObject/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
      tags: ['Statistics'],
      summary: 'Count difference of active objects, by type, for specified species and date range',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: type('string'),
        dateToYYYYMMDD: type('string'),
      }),
    ),
  getStatsDiffGeneTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/diff/geneType/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
      tags: ['Statistics'],
      summary: 'Count difference of gene types, for specified species and date range',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: type('string'),
        dateToYYYYMMDD: type('string'),
      }),
    ),
  getStatsDiffObjectStatusSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/diff/objectStatus/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
      tags: ['Statistics'],
      summary:
        'Count difference of objects with given status, for specified species and date range',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: type('string'),
        dateToYYYYMMDD: type('string'),
      }),
    ),
  getStatsDiffObjectWithRefSeqSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/diff/objectWithRefSeq/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
      tags: ['Statistics'],
      summary:
        'Count difference of objects with reference sequence(s), by object type, for specified species and date range',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: type('string'),
        dateToYYYYMMDD: type('string'),
      }),
    ),
  getStatsDiffObjectWithReferenceSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/diff/objectWithReference/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
      tags: ['Statistics'],
      summary:
        'Count difference of objects with reference, by object type, for specified species and date range',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: type('string'),
        dateToYYYYMMDD: type('string'),
      }),
    ),
  getStatsDiffObjectWithXdbSpeciesTypeKeyObjectKeyDateFromYYYYMMDDDateToYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/diff/objectWithXdb/{speciesTypeKey}/{objectKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
      tags: ['Statistics'],
      summary:
        'Count difference of objects with external database ids, by database id, for specified species, object type and date range',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        objectKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: type('string'),
        dateToYYYYMMDD: type('string'),
      }),
    ),
  getStatsDiffProteinInteractionSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/diff/proteinInteraction/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
      tags: ['Statistics'],
      summary: 'Count difference of protein interactions, for specified species and date range',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: type('string'),
        dateToYYYYMMDD: type('string'),
      }),
    ),
  getStatsDiffQtlInheritanceTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/diff/qtlInheritanceType/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
      tags: ['Statistics'],
      summary:
        'Count difference of strains, by qtl inheritance type, for specified species and date range',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: type('string'),
        dateToYYYYMMDD: type('string'),
      }),
    ),
  getStatsDiffRetiredObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/diff/retiredObject/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
      tags: ['Statistics'],
      summary: 'Count difference of retired objects, by type, for specified species and date range',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: type('string'),
        dateToYYYYMMDD: type('string'),
      }),
    ),
  getStatsDiffStrainTypeSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/diff/strainType/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
      tags: ['Statistics'],
      summary: 'Count difference of strain types, for specified species and date range',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: type('string'),
        dateToYYYYMMDD: type('string'),
      }),
    ),
  getStatsDiffWithdrawnObjectSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/diff/withdrawnObject/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
      tags: ['Statistics'],
      summary:
        'Count difference of withdrawn objects, by type, for specified species and date range',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: type('string'),
        dateToYYYYMMDD: type('string'),
      }),
    ),
  getStatsDiffXdbSpeciesTypeKeyDateFromYYYYMMDDDateToYYYYMMDD: oc
    .route({
      method: 'GET',
      path: '/stats/diff/xdb/{speciesTypeKey}/{dateFromYYYYMMDD}/{dateToYYYYMMDD}',
      tags: ['Statistics'],
      summary: 'Count difference of external database ids, for specified species and date range',
    })
    .input(
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateFromYYYYMMDD: type('string'),
        dateToYYYYMMDD: type('string'),
      }),
    ),
  getStatsTermAccIdFilterAccId: oc
    .route({
      method: 'GET',
      path: '/stats/term/{accId}/{filterAccId}',
      tags: ['Statistics'],
      summary: 'getTermStats',
    })
    .input(type({ accId: type('string'), filterAccId: type('string') })),
  getStrainsAll: oc.route({
    method: 'GET',
    path: '/strains/all',
    tags: ['Rat Strain'],
    summary: 'Return all active strains in RGD',
  }),
  getStrainsChrStartStopMapKey: oc
    .route({
      method: 'GET',
      path: '/strains/{chr}/{start}/{stop}/{mapKey}',
      tags: ['Rat Strain'],
      summary: 'Return all active strains by position',
    })
    .input(
      type({
        chr: type('string'),
        start: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        stop: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        mapKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
  getStrainsRgdId: oc
    .route({
      method: 'GET',
      path: '/strains/{rgdId}',
      tags: ['Rat Strain'],
      summary: 'Return a strain by RGD ID',
    })
    .input(
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
}
