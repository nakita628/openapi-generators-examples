import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      accId: type('string'),
      includeChildren: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      refRgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      ontologyPrefix: type('string'),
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
    type({
      accId: type('string'),
      rgdId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
