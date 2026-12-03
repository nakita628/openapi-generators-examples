import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { DateTimeJsonResponseSchema, ListJsonResponseSchema } from './components'

export const contract = {
  getIp: oc
    .route({
      method: 'GET',
      path: '/ip',
      summary:
        'request the current time based on the ip of the request. note: this is a "best guess" obtained from open-source data.',
      successDescription: 'the current time for the timezone requested in JSON format',
    })
    .output(DateTimeJsonResponseSchema),
  getIpTxt: oc.route({
    method: 'GET',
    path: '/ip.txt',
    summary:
      'request the current time based on the ip of the request. note: this is a "best guess" obtained from open-source data.',
    successDescription: 'the current time for the timezone requested in plain text',
  }),
  getIpIpv4: oc
    .route({
      method: 'GET',
      path: '/ip/{ipv4}',
      summary:
        'request the current time based on the ip of the request. note: this is a "best guess" obtained from open-source data.',
      successDescription: 'the current time for the timezone requested in JSON format',
    })
    .input(type({ ipv4: type('string') }))
    .output(DateTimeJsonResponseSchema),
  getIpIpv4Txt: oc
    .route({
      method: 'GET',
      path: '/ip/{ipv4}.txt',
      summary:
        'request the current time based on the ip of the request. note: this is a "best guess" obtained from open-source data.',
      successDescription: 'the current time for the timezone requested in plain text',
    })
    .input(type({ ipv4: type('string') })),
  getTimezone: oc.route({
    method: 'GET',
    path: '/timezone',
    summary: 'a listing of all timezones.',
  }),
  getTimezoneTxt: oc.route({
    method: 'GET',
    path: '/timezone.txt',
    summary: 'a listing of all timezones.',
  }),
  getTimezoneArea: oc
    .route({
      method: 'GET',
      path: '/timezone/{area}',
      summary: 'a listing of all timezones available for that area.',
      successDescription: 'the list of available timezones in JSON format',
    })
    .input(type({ area: type('string') }))
    .output(ListJsonResponseSchema),
  getTimezoneAreaTxt: oc
    .route({
      method: 'GET',
      path: '/timezone/{area}.txt',
      summary: 'a listing of all timezones available for that area.',
      successDescription: 'the list of available timezones in plain text',
    })
    .input(type({ area: type('string') })),
  getTimezoneAreaLocation: oc
    .route({
      method: 'GET',
      path: '/timezone/{area}/{location}',
      summary: 'request the current time for a timezone.',
      successDescription: 'the current time for the timezone requested in JSON format',
    })
    .input(type({ area: type('string'), location: type('string') }))
    .output(DateTimeJsonResponseSchema),
  getTimezoneAreaLocationTxt: oc
    .route({
      method: 'GET',
      path: '/timezone/{area}/{location}.txt',
      summary: 'request the current time for a timezone.',
      successDescription: 'the current time for the timezone requested in plain text',
    })
    .input(type({ area: type('string'), location: type('string') })),
  getTimezoneAreaLocationRegion: oc
    .route({
      method: 'GET',
      path: '/timezone/{area}/{location}/{region}',
      summary: 'request the current time for a timezone.',
      successDescription: 'the current time for the timezone requested in JSON format',
    })
    .input(type({ area: type('string'), location: type('string'), region: type('string') }))
    .output(DateTimeJsonResponseSchema),
  getTimezoneAreaLocationRegionTxt: oc
    .route({
      method: 'GET',
      path: '/timezone/{area}/{location}/{region}.txt',
      summary: 'request the current time for a timezone.',
      successDescription: 'the current time for the timezone requested in plain text',
    })
    .input(type({ area: type('string'), location: type('string'), region: type('string') })),
}
