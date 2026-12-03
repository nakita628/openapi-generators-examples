import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getGetArrivalsAndDeparturesByCRSCRS: oc
    .route({
      method: 'GET',
      path: '/getArrivalsAndDeparturesByCRS/{CRS}',
      tags: ['Departures & Arrivals'],
      summary:
        'getArrivalsAndDeparturesByCRS is used to get a list of services arriving to and departing from a UK train station by the CRS (Computer Reservation System) code. This will typically return a list of train services, but will also return any replacement bus or ferry services that are in place.',
      successDescription: '**OK**: The API Request was successful and returned data.',
    })
    .input(
      v.object({
        CRS: v.pipe(v.string(), v.codePoints(3)),
        apiKey: v.string(),
        numServices: v.optional(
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
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        timeOffset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -239, maximum: 119 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-239),
                v.maxValue(119),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        timeWindow: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '120',
            ),
            v.metadata({ default: 120 }),
          ),
        ),
        serviceDetails: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        filterStation: v.optional(v.string()),
        filterType: v.optional(v.string()),
      }),
    ),
  getGetArrivalsByCRSCRS: oc
    .route({
      method: 'GET',
      path: '/getArrivalsByCRS/{CRS}',
      tags: ['Departures & Arrivals'],
      summary:
        'getArrivalsByCRS is used to get a list of services arriving to a UK train station by the CRS (Computer Reservation System) code. This will typically return a list of train services, but will also return any replacement bus or ferry services that are in place.',
      successDescription: '**OK**: The API Request was successful and returned data.',
    })
    .input(
      v.object({
        CRS: v.pipe(v.string(), v.codePoints(3)),
        apiKey: v.string(),
        numServices: v.optional(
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
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        timeOffset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -239, maximum: 119 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-239),
                v.maxValue(119),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        timeWindow: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '120',
            ),
            v.metadata({ default: 120 }),
          ),
        ),
        serviceDetails: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        filterStation: v.optional(v.string()),
      }),
    ),
  getGetDeparturesByCRSCRS: oc
    .route({
      method: 'GET',
      path: '/getDeparturesByCRS/{CRS}',
      tags: ['Departures & Arrivals'],
      summary:
        'getDeparturesByCRS is used to get a list of services departing from a UK train station by the CRS (Computer Reservation System) code. This will typically return a list of train services, but will also return any replacement bus or ferry services that are in place.',
      successDescription: '**OK**: The API Request was successful and returned data.',
    })
    .input(
      v.object({
        CRS: v.pipe(v.string(), v.codePoints(3)),
        apiKey: v.string(),
        numServices: v.optional(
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
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        timeOffset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -239, maximum: 119 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-239),
                v.maxValue(119),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        timeWindow: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '120',
            ),
            v.metadata({ default: 120 }),
          ),
        ),
        serviceDetails: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        filterStation: v.optional(v.string()),
      }),
    ),
  getGetFastestDeparturesByCRSCRS: oc
    .route({
      method: 'GET',
      path: '/getFastestDeparturesByCRS/{CRS}',
      tags: ['Fastest and Next Departures'],
      summary:
        'getFastestDeparturesByCRS is used to get the fastest next service running between two stations. Multiple destinations can be specified. This will typically return a single train service, but will also return a replacement bus or ferry service if in place.',
      successDescription: '**OK**: The API Request was successful and returned data.',
    })
    .input(
      v.object({
        CRS: v.pipe(v.string(), v.codePoints(3)),
        apiKey: v.string(),
        filterList: v.string(),
        timeOffset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -239, maximum: 119 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-239),
                v.maxValue(119),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        timeWindow: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '120',
            ),
            v.metadata({ default: 120 }),
          ),
        ),
        serviceDetails: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    ),
  getGetNextDeparturesByCRSCRS: oc
    .route({
      method: 'GET',
      path: '/getNextDeparturesByCRS/{CRS}',
      tags: ['Fastest and Next Departures'],
      summary:
        'getNextDeparturesByCRS is used to get the next service running between two stations. Multiple destinations can be specified. This will typically return a single train service, but will also return a replacement bus or ferry service if in place. This will return the next departures for each of the filterList stations specified. It may not return the fastest next service. To get the fastest next service use the getFastestDeparturesByCRS endpoint.',
      successDescription: '**OK**: The API Request was successful and returned data.',
    })
    .input(
      v.object({
        CRS: v.pipe(v.string(), v.codePoints(3)),
        apiKey: v.string(),
        filterList: v.string(),
        timeOffset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -239, maximum: 119 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-239),
                v.maxValue(119),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        timeWindow: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '120',
            ),
            v.metadata({ default: 120 }),
          ),
        ),
        serviceDetails: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    ),
  getGetServiceDetailsByIDServiceID: oc
    .route({
      method: 'GET',
      path: '/getServiceDetailsByID/{serviceID}',
      tags: ['Service Information'],
      summary:
        'getServiceDetailsByID is used to get information on a service, by the Service ID. This will typically return a train service, but will also return a bus and ferry services. The Service ID must be provided in the serviceIDUrlSafe format that is provided in the response for Arrival and Departure Boards. A service ID is specific to a station, and can only be looked up for a short time after a train/bus/ferry arrives at, or departs from a station. This is a National Rail limitation.',
      successDescription: '**OK**: The API Request was successful and returned data.',
    })
    .input(v.object({ serviceID: v.string(), apiKey: v.string() })),
}
