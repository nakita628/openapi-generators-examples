import { os } from '@orpc/server'
import * as v from 'valibot'
import { AnnotationRequestSchema } from '../components'

export const postAnnotations = os
  .route({
    method: 'POST',
    path: '/annotations/',
    tags: ['Annotation'],
    summary: 'Return a list of genes annotated to an ontology term',
  })
  .input(AnnotationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnnotationsAccIdRgdId = os
  .route({
    method: 'GET',
    path: '/annotations/accId/{rgdId}',
    tags: ['Annotation'],
    summary: 'Returns a list ontology term accession IDs annotated to an rgd object',
  })
  .input(
    v.object({
      rgdId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnnotationsCountAccIdIncludeChildren = os
  .route({
    method: 'GET',
    path: '/annotations/count/{accId}/{includeChildren}',
    tags: ['Annotation'],
    summary: 'Returns annotation count for ontology accession ID',
  })
  .input(
    v.object({
      accId: v.string(),
      includeChildren: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildren = os
  .route({
    method: 'GET',
    path: '/annotations/count/{accId}/{speciesTypeKey}/{includeChildren}',
    tags: ['Annotation'],
    summary: 'Returns annotation count for ontology accession ID and speicies',
  })
  .input(
    v.object({
      accId: v.string(),
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      includeChildren: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectType = os
  .route({
    method: 'GET',
    path: '/annotations/count/{accId}/{speciesTypeKey}/{includeChildren}/{objectType}',
    tags: ['Annotation'],
    summary: 'Returns annotation count for ontology accession ID and object type',
  })
  .input(
    v.object({
      accId: v.string(),
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      includeChildren: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      objectType: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnnotationsReferenceRefRgdId = os
  .route({
    method: 'GET',
    path: '/annotations/reference/{refRgdId}',
    tags: ['Annotation'],
    summary: 'Returns a list of annotations for a reference',
  })
  .input(
    v.object({
      refRgdId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnnotationsRgdIdRgdId = os
  .route({
    method: 'GET',
    path: '/annotations/rgdId/{rgdId}',
    tags: ['Annotation'],
    summary: 'Returns a list of annotations by RGD ID',
  })
  .input(
    v.object({
      rgdId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnnotationsRgdIdRgdIdOntologyPrefix = os
  .route({
    method: 'GET',
    path: '/annotations/rgdId/{rgdId}/{ontologyPrefix}',
    tags: ['Annotation'],
    summary: 'Returns a list of annotations by RGD ID and ontology prefix',
  })
  .input(
    v.object({
      rgdId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ontologyPrefix: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnnotationsAccIdRgdId = os
  .route({
    method: 'GET',
    path: '/annotations/{accId}/{rgdId}',
    tags: ['Annotation'],
    summary: 'Returns a list of annotations by RGD ID and ontology term accession ID',
  })
  .input(
    v.object({
      accId: v.string(),
      rgdId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnnotationsAccIdSpeciesTypeKeyIncludeChildren = os
  .route({
    method: 'GET',
    path: '/annotations/{accId}/{speciesTypeKey}/{includeChildren}',
    tags: ['Annotation'],
    summary: "Returns a list annotations for an ontology term or a term and it's children",
  })
  .input(
    v.object({
      accId: v.string(),
      speciesTypeKey: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      includeChildren: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
