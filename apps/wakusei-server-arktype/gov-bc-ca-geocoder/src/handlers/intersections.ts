import { os } from '@orpc/server'
import { type } from 'arktype'

export const getIntersectionsNearOutputFormat = os
  .route({
    method: 'GET',
    path: '/intersections/near.{outputFormat}',
    tags: ['intersections'],
    summary: 'Find intersections near to a geographic point',
    description: 'Represents intersections near a given point',
    successDescription:
      'A list of selected intersections near a given point. Each intersection is in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
  })
  .input(
    type({
      outputFormat: type("'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'"),
      point: type('string'),
      'maxDistance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      outputSRS: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'minDegree?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'maxDegree?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntersectionsNearestOutputFormat = os
  .route({
    method: 'GET',
    path: '/intersections/nearest.{outputFormat}',
    tags: ['intersections'],
    summary: 'Find nearest intersection to a geographic point',
    description: 'Represents the closest intersection to a given point',
    successDescription:
      'The nearest intersection in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
  })
  .input(
    type({
      outputFormat: type("'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'"),
      point: type('string'),
      'maxDistance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'minDegree?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'maxDegree?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntersectionsWithinOutputFormat = os
  .route({
    method: 'GET',
    path: '/intersections/within.{outputFormat}',
    tags: ['intersections'],
    summary: 'Find intersections in a geographic area',
    description: 'Represents all intersections within a given area',
    successDescription:
      'A list of selected intersections within the given area. Each intersection is in Each intersection is in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
  })
  .input(
    type({
      outputFormat: type("'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'"),
      bbox: type('string'),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'minDegree?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'maxDegree?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntersectionsIntersectionIDOutputFormat = os
  .route({
    method: 'GET',
    path: '/intersections/{intersectionID}.{outputFormat}',
    tags: ['intersections'],
    summary: 'Get an intersection by its unique ID',
    description: 'Represents a individual intersection',
    successDescription:
      'The Intersection with the requested intersectionID in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
  })
  .input(
    type({
      intersectionID: type('string'),
      outputFormat: type("'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'"),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
