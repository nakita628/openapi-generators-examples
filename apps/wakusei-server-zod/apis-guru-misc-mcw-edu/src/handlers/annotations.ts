import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      rgdId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
  .input(z.object({ accId: z.string(), includeChildren: z.stringbool() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildren = os
  .route({
    method: 'GET',
    path: '/annotations/count/{accId}/{speciesTypeKey}/{includeChildren}',
    tags: ['Annotation'],
    summary: 'Returns annotation count for ontology accession ID and speicies',
  })
  .input(
    z.object({
      accId: z.string(),
      speciesTypeKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      includeChildren: z.stringbool(),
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
    z.object({
      accId: z.string(),
      speciesTypeKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      includeChildren: z.stringbool(),
      objectType: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      refRgdId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      rgdId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      rgdId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ontologyPrefix: z.string(),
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
    z.object({
      accId: z.string(),
      rgdId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      accId: z.string(),
      speciesTypeKey: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      includeChildren: z.stringbool(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
