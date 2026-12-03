import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        cid: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .input(v.object({ nid: v.string() })),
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
    .input(
      v.object({ file: v.string(), fmt: v.picklist(['kml', 'kml', 'kmzppa', 'shp', 'tiff']) }),
    ),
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
      v.object({
        n: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        e: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        w: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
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
      v.object({
        antenna: v.optional(AntennaSchema),
        environment: v.optional(EnvironmentSchema),
        model: v.optional(ModelSchema),
        network: v.pipe(
          v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'Testing'),
          v.description('Network name/group'),
        ),
        output: v.optional(OutputSchema),
        receiver: v.optional(ReceiverSchema),
        site: v.pipe(
          v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'A1'),
          v.description('Site name'),
        ),
        transmitter: v.optional(TransmitterSchema),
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
      v.object({
        features: v.optional(v.array(FeatureSchema)),
        name: v.optional(v.string(), 'Clutter'),
        type: v.optional(v.string(), 'FeatureCollection'),
      }),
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
    .input(v.object({ network: v.string(), name: v.string() })),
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
    .input(v.object({ network: v.string(), name: v.string() })),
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
      v.object({
        net: v.string(),
        nam: v.string(),
        lat: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        lon: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        alt: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        rxg: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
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
      v.object({
        antenna: v.optional(AntennaSchema),
        environment: v.optional(EnvironmentSchema),
        model: v.optional(ModelSchema),
        network: v.pipe(
          v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'Testing'),
          v.description('Network name/group'),
        ),
        output: v.optional(OutputSchema),
        receiver: v.optional(ReceiverSchema),
        site: v.pipe(
          v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'Link'),
          v.description('Site name'),
        ),
        transmitter: v.optional(TransmitterSchema),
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
      v.object({
        antenna: v.optional(AntennaSchema),
        environment: v.optional(EnvironmentSchema),
        model: v.optional(ModelSchema),
        network: v.pipe(
          v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'Testing'),
          v.description('Network name/group'),
        ),
        output: v.optional(OutputSchema),
        points: v.optional(v.array(PointSchema)),
        receiver: v.optional(ReceiverSchema),
        site: v.pipe(
          v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'Points'),
          v.description('Site name'),
        ),
        transmitter: v.optional(TransmitterSchema),
      }),
    ),
}
