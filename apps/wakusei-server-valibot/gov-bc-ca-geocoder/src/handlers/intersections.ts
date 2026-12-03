import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      outputFormat: v.optional(
        v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
        'json',
      ),
      point: v.string(),
      maxDistance: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      outputSRS: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(4326),
              v.literal(4269),
              v.literal(3005),
              v.literal(26907),
              v.literal(26908),
              v.literal(26909),
              v.literal(26910),
              v.literal(26911),
            ]),
          ),
          '4326',
        ),
        v.metadata({ default: 4326 }),
      ),
      maxResults: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      minDegree: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '2',
          ),
          v.metadata({ default: 2 }),
        ),
      ),
      maxDegree: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
    v.object({
      outputFormat: v.optional(
        v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
        'json',
      ),
      point: v.string(),
      maxDistance: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      outputSRS: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(4326),
                v.literal(4269),
                v.literal(3005),
                v.literal(26907),
                v.literal(26908),
                v.literal(26909),
                v.literal(26910),
                v.literal(26911),
              ]),
            ),
            '4326',
          ),
          v.metadata({ default: 4326 }),
        ),
      ),
      minDegree: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '2',
          ),
          v.metadata({ default: 2 }),
        ),
      ),
      maxDegree: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
    v.object({
      outputFormat: v.optional(
        v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
        'json',
      ),
      bbox: v.string(),
      outputSRS: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(4326),
                v.literal(4269),
                v.literal(3005),
                v.literal(26907),
                v.literal(26908),
                v.literal(26909),
                v.literal(26910),
                v.literal(26911),
              ]),
            ),
            '4326',
          ),
          v.metadata({ default: 4326 }),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
      minDegree: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '2',
          ),
          v.metadata({ default: 2 }),
        ),
      ),
      maxDegree: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
    v.object({
      intersectionID: v.string(),
      outputFormat: v.optional(
        v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
        'json',
      ),
      outputSRS: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(4326),
                v.literal(4269),
                v.literal(3005),
                v.literal(26907),
                v.literal(26908),
                v.literal(26909),
                v.literal(26910),
                v.literal(26911),
              ]),
            ),
            '4326',
          ),
          v.metadata({ default: 4326 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
