import { os } from '@orpc/server'
import * as z from 'zod'

export const getH323Devices = os
  .route({
    method: 'GET',
    path: '/h323/devices',
    tags: ['Devices'],
    summary: 'List H.323/SIP devices',
    description:
      'A H.323 or SIP device can make a video call to a [Room Connector](https://support.zoom.us/hc/en-us/articles/201363273-Getting-Started-With-H-323-SIP-Room-Connector) to join a Zoom cloud meeting. A Room Connector can also call out to a H.323 or SIP device to join a Zoom cloud meeting. Use this API to list all H.323/SIP Devices on a Zoom account.<br><br>\n**Scopes:** `h323:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nList of H.323/SIP devices returned.<br>\n**Error Code:** `200`<br>\nNo permission.',
  })
  .input(
    z.object({
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
      page_number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        z
          .object({
            next_page_token: z
              .string()
              .meta({
                description:
                  'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
              })
              .exactOptional(),
            page_count: z
              .int()
              .meta({ description: 'The number of pages returned for the request made.' })
              .exactOptional(),
            page_number: z
              .int()
              .default(1)
              .meta({
                description:
                  '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
              })
              .exactOptional(),
            page_size: z
              .int()
              .max(300)
              .default(30)
              .meta({ description: 'The number of records returned with a single API call.' })
              .exactOptional(),
            total_records: z
              .int()
              .meta({ description: 'The total number of all the records available across pages.' })
              .exactOptional(),
          })
          .meta({ description: 'Pagination Object.' }),
        z.object({
          devices: z
            .array(
              z.intersection(
                z.object({ id: z.string().meta({ description: 'Device ID.' }).exactOptional() }),
                z
                  .object({
                    encryption: z
                      .enum(['auto', 'yes', 'no'])
                      .meta({
                        description:
                          'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                      }),
                    ip: z.string().meta({ description: 'Device IP.' }),
                    name: z.string().max(64).meta({ description: 'Device name.' }),
                    protocol: z
                      .enum(['H.323', 'SIP'])
                      .meta({
                        description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
                      }),
                  })
                  .meta({ description: 'The H.323/SIP device object.' }),
              ),
            )
            .meta({ description: 'List of H.323/SIP Device objects.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of H.323/SIP Devices.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postH323Devices = os
  .route({
    method: 'POST',
    path: '/h323/devices',
    tags: ['Devices'],
    summary: 'Create a H.323/SIP device',
    description:
      'A H.323 or SIP device can make a video call to a [Room Connector](https://support.zoom.us/hc/en-us/articles/201363273-Getting-Started-With-H-323-SIP-Room-Connector) to join a Zoom cloud meeting. A Room Connector can also call out to a H.323 or SIP device to join a Zoom cloud meeting. Use this API to add a H.323/SIP device to your Zoom account<br><br>\n**Scopes:** `h323:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` <br>',
    successDescription: '**Error Code:** `200`<br>\nNo permission.',
  })
  .input(
    z
      .object({
        encryption: z
          .enum(['auto', 'yes', 'no'])
          .meta({
            description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
          }),
        ip: z.string().meta({ description: 'Device IP.' }),
        name: z.string().max(64).meta({ description: 'Device name.' }),
        protocol: z
          .enum(['H.323', 'SIP'])
          .meta({ description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.' }),
      })
      .meta({ description: 'The H.323/SIP device object.' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteH323DevicesDeviceId = os
  .route({
    method: 'DELETE',
    path: '/h323/devices/{deviceId}',
    tags: ['Devices'],
    summary: 'Delete a H.323/SIP device',
    description:
      'A H.323 or SIP device can make a video call to a [Room Connector](https://support.zoom.us/hc/en-us/articles/201363273-Getting-Started-With-H-323-SIP-Room-Connector) to join a Zoom cloud meeting. A Room Connector can also call out to a H.323 or SIP device to join a Zoom cloud meeting. Use this API to delete a H.323/SIP device from your Zoom account.<br><br>\n**Scopes:** `h323:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>',
    successDescription: 'You do not have the permission to delete this device.',
  })
  .input(z.object({ deviceId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchH323DevicesDeviceId = os
  .route({
    method: 'PATCH',
    path: '/h323/devices/{deviceId}',
    tags: ['Devices'],
    summary: 'Update a H.323/SIP device',
    description:
      'A H.323 or SIP device can make a video call to a [Room Connector](https://support.zoom.us/hc/en-us/articles/201363273-Getting-Started-With-H-323-SIP-Room-Connector) to join a Zoom cloud meeting. A Room Connector can also call out to a H.323 or SIP device to join a Zoom cloud meeting. Use this API to edit information of a H.323/SIP device from your Zoom account.<br><br>\n**Scopes:** `h323:write:admin`<br>\n <br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nH.323/SIP device updated.',
  })
  .input(
    z.object({
      deviceId: z.string(),
      encryption: z
        .enum(['auto', 'yes', 'no'])
        .meta({
          description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
        }),
      ip: z.string().meta({ description: 'Device IP.' }),
      name: z.string().max(64).meta({ description: 'Device name.' }),
      protocol: z
        .enum(['H.323', 'SIP'])
        .meta({ description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
