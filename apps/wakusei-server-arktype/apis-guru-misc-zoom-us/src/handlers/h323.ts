import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'page_number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'next_page_token?': type('string').describe(
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        ),
        'page_count?': type('number.integer').describe(
          'The number of pages returned for the request made.',
        ),
        'page_number?': type('number.integer').describe(
          '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
        ),
        'page_size?': type('number.integer <= 300').describe(
          'The number of records returned with a single API call.',
        ),
        'total_records?': type('number.integer').describe(
          'The total number of all the records available across pages.',
        ),
      }).describe('Pagination Object.'),
    )
      .and(
        type({
          'devices?': type(
            type(type({ 'id?': type('string').describe('Device ID.') })).and(
              type({
                encryption: type("'auto' | 'yes' | 'no'").describe(
                  'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                ),
                ip: type('string').describe('Device IP.'),
                name: type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                  )
                  .describe('Device name.'),
                protocol: type("'H.323' | 'SIP'").describe(
                  'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
                ),
              }).describe('The H.323/SIP device object.'),
            ),
          )
            .array()
            .describe('List of H.323/SIP Device objects.'),
        }),
      )
      .describe('List of H.323/SIP Devices.'),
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
    type({
      encryption: type("'auto' | 'yes' | 'no'").describe(
        'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
      ),
      ip: type('string').describe('Device IP.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Device name.'),
      protocol: type("'H.323' | 'SIP'").describe(
        'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
      ),
    }).describe('The H.323/SIP device object.'),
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
  .input(type({ deviceId: type('string') }))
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
    type({
      deviceId: type('string'),
      encryption: type("'auto' | 'yes' | 'no'").describe(
        'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
      ),
      ip: type('string').describe('Device IP.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Device name.'),
      protocol: type("'H.323' | 'SIP'").describe(
        'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
