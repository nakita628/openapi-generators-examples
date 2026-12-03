import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getBng2latlongEastingNorthing: oc
    .route({
      method: 'GET',
      path: '/bng2latlong/{easting}/{northing}',
      summary: 'Returns latitude and longitude for the given easting and northing.',
      description:
        'Takes an OSGB36 easting and northing (British National Grid) and returns the geographically equivalent WGS84 latitude and longitude.\n#### A successful request returns the following fields:\n* status - this will be `ok`\n* easting - the easting provided in the request\n* northing - the northing provided in the request\n* latitude - the latitude of the converted coordinates\n* longitude - the longitude of the converted coordinates\n#### An unsuccessful request returns the following fields:\n* status - this will be `error`\n* error - an error message\n',
      successDescription:
        'A JSON object containing the original easting and northing, and the converted latitude and longitude.',
    })
    .input(
      z.object({
        easting: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        northing: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        easting: z
          .int()
          .meta({ examples: [326897] })
          .exactOptional(),
        error: z
          .string()
          .meta({
            examples: [
              'Both <easting> and <northing> must be provided, must be positive integers, and must be within range.',
            ],
          })
          .exactOptional(),
        latitude: z
          .number()
          .meta({ examples: [55.95271] })
          .exactOptional(),
        longitude: z
          .number()
          .meta({ examples: [-3.17227] })
          .exactOptional(),
        northing: z
          .int()
          .meta({ examples: [673919] })
          .exactOptional(),
        status: z.enum(['ok', 'error']).exactOptional(),
      }),
    ),
}
