import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AntennaSchema,
  EnvironmentSchema,
  FeatureSchema,
  ModelSchema,
  OutputSchema,
  PointSchema,
  ReceiverSchema,
  TransmitterSchema,
} from './components'

export const contract = {
  getArchiveDelete: oc
    .route({
      method: 'GET',
      path: '/archive/delete',
      tags: ['Manage'],
      summary: 'Delete a calculation from the database.',
      description:
        'Warning! you could lose data. This function will delete the entry from the database and the file from the disk. Accidental deletion can be reversed by contacting support with biscuits who maintain an offsite backup.',
      successDescription: 'Request OK',
    })
    .input(
      type({
        cid: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getArchiveDeleteNetwork: oc
    .route({
      method: 'GET',
      path: '/archive/delete/network',
      tags: ['Manage'],
      summary: 'Delete an entire network',
      description:
        'Warning! you could lose data. This function will delete the entry from the database and the file from the disk. Accidental deletion can be reversed by contacting support with biscuits who maintain an offsite backup.',
      successDescription: 'Request OK',
    })
    .input(type({ nid: type('string') })),
  getArchiveExport: oc
    .route({
      method: 'GET',
      path: '/archive/export',
      tags: ['Manage'],
      summary: 'Export a calculation in a GIS file format',
      description:
        'Download your data in a format suitable for a third party viewer like Google Earth or ESRI Arcmap.',
      successDescription: 'Request OK',
    })
    .input(type({ file: type('string'), fmt: type("'kml' | 'kml' | 'kmzppa' | 'shp' | 'tiff'") })),
  getArchiveList: oc
    .route({
      method: 'GET',
      path: '/archive/list',
      tags: ['Manage'],
      summary: 'List calculations from your archive',
      description:
        "List your area and path calculations, sorted by time and limited to the last few hundred. To fetch all for a given network append a 'net' filter with the network name.",
      successDescription: 'Request OK',
    })
    .input(
      type({
        'n?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'e?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        's?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'w?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      }),
    ),
  postArea: oc
    .route({
      method: 'POST',
      path: '/area',
      tags: ['Create'],
      summary: 'Create a point-to-multipoint heatmap',
      description:
        "An area coverage assumes the same receiver height at all locations out to fixed radius (maximum 300km). Due to it's exhaustive processing it is the slowest of all the API calls. Speed can be improved significantly by adjusting the resolution 'res' parameter. A basic request needs transmitter, receiver, antenna and output objects defined as a minimum. Model and environment options will enhance accuracy.",
      successDescription: 'Request OK',
    })
    .input(
      type({
        'antenna?': AntennaSchema,
        'environment?': EnvironmentSchema,
        'model?': ModelSchema,
        'network?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
          .describe('Network name/group'),
        'output?': OutputSchema,
        'receiver?': ReceiverSchema,
        'site?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
          .describe('Site name'),
        'transmitter?': TransmitterSchema,
      }),
    ),
  postClutterAdd: oc
    .route({
      method: 'POST',
      path: '/clutter/add',
      tags: ['Manage'],
      summary: 'Upload clutter data as GeoJSON',
      description:
        'Upload GeoJSON lineString and polygon features to your account. The height property is in metres and the material code / type / attenuation are.. 1\tTrees –\t0.25,2Trees +\t0.5,3\tTimber –\t1.0,4\tTimber +\t1.5,5\tBrick – \t1.5,6\tBrick +\t2.0,7\tConcrete –\t3.0,8\tConcrete +\t4.0,9\tMetal\t6.0',
      successDescription: 'Request OK',
    })
    .input(
      type({ 'features?': type(FeatureSchema).array(), 'name?': 'string', 'type?': 'string' }),
    ),
  getInterference: oc
    .route({
      method: 'GET',
      path: '/interference',
      tags: ['Analyse'],
      summary: 'Find the best server for overlapping coverage',
      description:
        'Merge and analyse sites within a network channel to determine the best server at a given location. Each site will be dynamically allocated a monochrome colour from a palette and the strongest signal promoted at a given location.',
      successDescription: 'Request OK',
    })
    .input(type({ network: type('string'), name: type('string') })),
  getMesh: oc
    .route({
      method: 'GET',
      path: '/mesh',
      tags: ['Analyse'],
      summary: 'Merge sites into a super layer.',
      description:
        "A merge of 'area' calculations for a network to create a single super layer. Stronger signals are promoted over weaker ones. The same colour key must be used.",
      successDescription: 'Request OK',
    })
    .input(type({ network: type('string'), name: type('string') })),
  getNetwork: oc
    .route({
      method: 'GET',
      path: '/network',
      tags: ['Analyse'],
      summary: 'Find the best server for somewhere',
      description:
        'Query your network to find the best server(s) for a given receiver/customer location. A previously generated network is required.',
      successDescription: 'Request OK',
    })
    .input(
      type({
        net: type('string'),
        nam: type('string'),
        lat: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        lon: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        alt: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'rxg?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      }),
    ),
  postPath: oc
    .route({
      method: 'POST',
      path: '/path',
      tags: ['Create'],
      summary: 'Point-to-point path profile analysis (Tx to Rx)',
      description:
        'A path profile is a single link from A to B. It is much faster than an area calculation and can be used out to 300km. A basic request needs transmitter, receiver, antenna and output objects defined as a minimum. Model and environment options will enhance accuracy.',
      successDescription: 'Request OK',
    })
    .input(
      type({
        'antenna?': AntennaSchema,
        'environment?': EnvironmentSchema,
        'model?': ModelSchema,
        'network?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
          .describe('Network name/group'),
        'output?': OutputSchema,
        'receiver?': ReceiverSchema,
        'site?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
          .describe('Site name'),
        'transmitter?': TransmitterSchema,
      }),
    ),
  postPoints: oc
    .route({
      method: 'POST',
      path: '/points',
      tags: ['Create'],
      summary: 'Point-to-multipoint path profile analysis (Many Tx, one Rx)',
      description:
        'The points function tests many transmitters and one receiver and is designed for route analysis. A minimal request needs a transmitters array of (latitude,longitude,altitude) locations, antenna, receiver and output objects defined as a minimum. Model and environment options will enhance accuracy.',
      successDescription: 'Request OK',
    })
    .input(
      type({
        'antenna?': AntennaSchema,
        'environment?': EnvironmentSchema,
        'model?': ModelSchema,
        'network?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
          .describe('Network name/group'),
        'output?': OutputSchema,
        'points?': type(PointSchema).array(),
        'receiver?': ReceiverSchema,
        'site?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
          .describe('Site name'),
        'transmitter?': TransmitterSchema,
      }),
    ),
}
