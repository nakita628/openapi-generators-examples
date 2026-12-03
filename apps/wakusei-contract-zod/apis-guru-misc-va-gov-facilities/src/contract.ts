import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  FacilitiesIdsResponseSchema,
  FacilitiesResponseSchema,
  FacilityReadResponseSchema,
  GeoFacilitiesResponseSchema,
  NearbyResponseSchema,
} from './components'

export const contract = {
  getFacilities: oc
    .route({
      method: 'GET',
      path: '/facilities',
      tags: ['facilities'],
      summary: 'Query facilities by location or IDs, with optional filters',
      description:
        'Query facilities by bounding box, latitude and longitude, state, visn, or zip code. Bounding box is specified as four `bbox[]` parameters, long1, lat1, long2, lat2. (Relative order is unimportant.)\n\nA query by latitude and longitude returns all facilities in the system, sorted by distance from that location.\n\nAll location queries support filtering by facility type, available services, and mobile status.\n\nOne can also retrieve facilities by ID using a comma-separated list like `?ids=id1,id2`. When requesting multiple facilities by ID, the API will return as many results as it can find matches for, omitting IDs where there is no match. It will not return an HTTP error code if it is unable to match a requested ID. Clients may supply IDs up to the limit their HTTP client enforces for URI path lengths. (Usually 2048 characters.)\n\nResults are paginated. JSON responses include pagination information in the standard JSON API "links" and "meta" elements. \n\n### Parameter combinations\nYou may optionally specify `page` and `per_page` with any query. You must specify one of the following parameter combinations: \n\n- `bbox[]`, with the option of any combination of `type`, `services[]`, or `mobile`\n\n- `ids`\n\n- `lat` and `long`, with the option of any combination of `ids`, `type`, `services[]`, or `mobile`\n\n- `state`, with the option of any combination of `type`, `services[]`, or `mobile`\n\n- `visn`\n\n- `zip`, with the option of any combination of `type`, `services[]`, or `mobile`\n\n Invalid combinations will return `400 Bad Request`.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        zip: z.string().exactOptional(),
        state: z.string().exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        long: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        'bbox[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.float32(),
                ),
              )
              .length(4),
          )
          .exactOptional(),
        visn: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        type: z.enum(['health', 'cemetery', 'benefits', 'vet_center']).exactOptional(),
        'services[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        mobile: z.stringbool().exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      }),
    )
    .output(FacilitiesResponseSchema),
  getFacilitiesAll: oc
    .route({
      method: 'GET',
      path: '/facilities/all',
      tags: ['facilities'],
      summary: 'Bulk download information for all facilities',
      description:
        'Retrieve all available facilities in a single operation, formatted as either a GeoJSON FeatureCollection or as a CSV. Due to the complexity of the facility resource type, the CSV response contains a subset of available facility data - specifically it omits the available services, patient satisfaction, and patient wait time data.',
      successDescription: 'Success',
    })
    .output(GeoFacilitiesResponseSchema),
  getFacilitiesId: oc
    .route({
      method: 'GET',
      path: '/facilities/{id}',
      tags: ['facilities'],
      summary: 'Retrieve a specific facility by ID',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
    .output(FacilityReadResponseSchema),
  getIds: oc
    .route({
      method: 'GET',
      path: '/ids',
      tags: ['facilities'],
      summary: 'Bulk download of all facility IDs',
      description: 'Retrieves all available facility IDs only',
      successDescription: 'Success',
    })
    .input(
      z.object({ type: z.enum(['health', 'cemetery', 'benefits', 'vet_center']).exactOptional() }),
    )
    .output(FacilitiesIdsResponseSchema),
  getNearby: oc
    .route({
      method: 'GET',
      path: '/nearby',
      tags: ['facilities'],
      summary:
        'Retrieve all VA health facilities reachable by driving within the specified time period',
      description:
        'Retrieve all VA health facilities that are located within a specified drive time from a specified location based on address (`street_address`, `city`, `state`, and `zip`) or coordinates (`lat` and `lng`). Optional filter parameters include `drive_time` and `services[]`. \n\nResults of this operation are paginated. Responses include pagination information in the standard JSON API "links" and "meta" elements. \n\nThe "attributes" element has information about the drive-time band that contains the requested location for each facility in the response. The values of `min_time` and `max_time` are in minutes. For example, a facility returned with a matched `min_time` of 10 and `max_time` of 20 is a 10 to 20 minute drive from the requested location.\n\nTo retrieve full details for nearby facilities, see the documentation for `/facilities?ids`.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        street_address: z.string().exactOptional(),
        city: z.string().exactOptional(),
        state: z.string().exactOptional(),
        zip: z.string().meta({ description: '##### or #####-####' }).exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        lng: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        drive_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(10),
              z.literal(20),
              z.literal(30),
              z.literal(40),
              z.literal(50),
              z.literal(60),
              z.literal(70),
              z.literal(80),
              z.literal(90),
            ]),
          )
          .default(90)
          .exactOptional(),
        'services[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(NearbyResponseSchema),
}
